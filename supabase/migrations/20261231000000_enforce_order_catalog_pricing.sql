CREATE OR REPLACE FUNCTION public.enforce_order_catalog_pricing()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public
AS $function$
DECLARE
  item jsonb;
  tree_id text;
  quantity_text text;
  quantity integer;
  catalog_price numeric;
  canonical_price numeric;
  catalog_name text;
  calculated_total numeric := 0;
  canonical_trees jsonb := '[]'::jsonb;
  item_count integer := 0;
BEGIN
  IF TG_OP = 'UPDATE' THEN
    IF (
      NEW.trees IS DISTINCT FROM OLD.trees
      OR NEW.total_price IS DISTINCT FROM OLD.total_price
    ) AND COALESCE(auth.role(), '') <> 'service_role' THEN
      RAISE EXCEPTION 'Only the order service may change order items or price.';
    END IF;

    IF NEW.status IS DISTINCT FROM OLD.status
      AND COALESCE(auth.role(), '') <> 'service_role'
      AND COALESCE(auth.jwt() -> 'app_metadata' ->> 'role', '') <> 'admin'
    THEN
      RAISE EXCEPTION 'Only the order service or an admin may change order status.';
    END IF;

    RETURN NEW;
  END IF;

  IF COALESCE(auth.role(), '') <> 'service_role' THEN
    RAISE EXCEPTION 'Orders must be created through the trusted order service.';
  END IF;

  IF jsonb_typeof(NEW.trees) IS DISTINCT FROM 'array' THEN
    RAISE EXCEPTION 'Order trees must be an array.';
  END IF;
  IF jsonb_array_length(NEW.trees) = 0 THEN
    RAISE EXCEPTION 'An order must contain at least one tree.';
  END IF;

  FOR item IN SELECT value FROM jsonb_array_elements(NEW.trees)
  LOOP
    item_count := item_count + 1;
    IF item_count > 30 THEN
      RAISE EXCEPTION 'An order may contain at most 30 tree types.';
    END IF;

    tree_id := item ->> 'id';
    quantity_text := item ->> 'qty';
    IF tree_id IS NULL
      OR quantity_text IS NULL
      OR quantity_text !~ '^[1-9][0-9]*$'
      OR length(quantity_text) > 3
    THEN
      RAISE EXCEPTION 'Order tree or quantity is invalid.';
    END IF;

    quantity := quantity_text::integer;
    IF quantity > 500 THEN
      RAISE EXCEPTION 'Order quantity is too large.';
    END IF;

    SELECT name, price
    INTO catalog_name, catalog_price
    FROM public.trees
    WHERE id::text = tree_id;

    IF NOT FOUND OR catalog_name IS NULL OR catalog_price IS NULL OR catalog_price < 0 THEN
      RAISE EXCEPTION 'An order tree is unavailable or has an invalid price.';
    END IF;

    canonical_price := round(catalog_price, 2);
    calculated_total := calculated_total + canonical_price * quantity;
    canonical_trees := canonical_trees || jsonb_build_array(
      jsonb_build_object(
        'id', tree_id,
        'name', catalog_name,
        'qty', quantity,
        'price', canonical_price
      )
    );
  END LOOP;

  NEW.trees := canonical_trees;
  NEW.total_price := calculated_total;
  NEW.status := CASE
    WHEN calculated_total = 0 THEN 'Confirmed'
    ELSE 'Pending Payment'
  END;

  RETURN NEW;
END;
$function$;

DROP TRIGGER IF EXISTS enforce_order_catalog_pricing_insert ON public.orders;
CREATE TRIGGER enforce_order_catalog_pricing_insert
BEFORE INSERT
ON public.orders
FOR EACH ROW
EXECUTE FUNCTION public.enforce_order_catalog_pricing();

DROP TRIGGER IF EXISTS enforce_order_catalog_pricing_update ON public.orders;
CREATE TRIGGER enforce_order_catalog_pricing_update
BEFORE UPDATE OF trees, total_price, status
ON public.orders
FOR EACH ROW
EXECUTE FUNCTION public.enforce_order_catalog_pricing();
