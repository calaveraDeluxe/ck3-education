// import _ from "lodash";
// import { useState } from "react";
// import { allIcons } from "../assets/all_icons";


export function Icons(): React.ReactNode {
  //   const [query, setQuery] = useState("");

  //   const minSize = _.minBy(allIcons, i => i.size);
  //   const maxSize = _.maxBy(allIcons, i => i.size);

  //   const [sizeGreaterThan, setSizeGreaterThan] = useState(minSize?.size || 0);

  //   const categories = [...new Set(allIcons.flatMap(i => i.categories))].map(c => [c, c.replace(/^Category:/, "")] as const);
  //   const filteredIcons = allIcons.filter(icon => {
  //     return icon.title.match(new RegExp(query, "i"),)
  //       && icon.size >= sizeGreaterThan;
  //   });

  //   return <>
  //     <div>
  //       <select>
  //         <option value="">All</option>
  //         {categories.map(c => <option key={c[1]} value={c[0]} >{c[1]}</option>)}
  //       </select>
  //       <input value={query} onChange={event => setQuery(event.target.value)} />
  //       <input type="range" min={minSize?.size} max={maxSize?.size} value={sizeGreaterThan} onChange={event => setSizeGreaterThan(parseInt(event.target.value))} />
  //       <div>
  //         {filteredIcons.length}/{allIcons.length}
  //       </div>
  //       <div className="IconGrid">
  //         {filteredIcons.slice(0, 50).map(icon => <div className="IconGrid-Icon" key={`${icon.sha1}-${icon.url}`}>
  //           <img className="IconGrid-Image" src={icon.url} />
  //           {icon.title}
  //           {icon.categories.map(c => <div key={c} >{c.replace(/^Category:/, "")}</div>)}
  //         </div>)}
  //       </div>
  //     </div>
  //   </>;

  return <></>;
}
