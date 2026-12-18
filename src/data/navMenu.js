export const navPath = (group, item) => `/${group.base}/${item.slug}`;

export const routePaths = (group) => group.items.map((item) => navPath(group, item));