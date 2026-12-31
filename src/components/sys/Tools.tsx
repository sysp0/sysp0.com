/** Names of tools, one after the other. They stay left to right inside a Persian line. */
export function Tools({ items }: { items: string[] }) {
  return <ul className="tools">{items.map((item) => <li key={item}><bdi dir="ltr">{item}</bdi></li>)}</ul>;
}
