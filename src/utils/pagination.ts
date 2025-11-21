export function paginateList(list, page = 1, limit = 10) {
  const offset = (page - 1) * limit;
  return {
    items: list.slice(offset, offset + limit),
    total: list.length,
    page,
    totalPages: Math.ceil(list.length / limit)
  };
}
