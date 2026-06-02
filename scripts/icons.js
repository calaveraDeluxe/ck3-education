// Node 18+ (fetch built-in)

/**
 * Run this in the web developer console to get an object with all images from https://ck3.paradoxwikis.com.
 * Copy them to icons.json.
 * 
 * Use code below to filter for categories, and generate an object for src/assets/icons.ts
a.filter(i => i.categories.some(c => c.includes("Legacy icons"))).reduce((acc, i) => {
  const parts = i.url.split("/");
  acc[parts[parts.length - 1].split(".")[0]] = i.url;
  return acc;
}, {})
 */

const API = "https://ck3.paradoxwikis.com/api.php";

/**
 * @typedef Image
 * @type {object}
 * @property {string} title
 */

/**
 * @typedef ImageInfo
 * @type {object}
 * @property {string} url
 * @property {string} size
 * @property {string} mime
 * @property {string} sha1
 */

/**
 * @typedef Category
 * @type {object}
 * @property {string} title
 */

/**
 * @typedef Page
 * @type {object}
 * @property {ImageInfo[]} imageinfo
 * @property {string} title
 * @property {Category[]} categories
 *
 */

/**
 * @typedef Query
 * @type {object}
 * @property {Image[]} allimages
 * @property {Page[]} pages
 */

/**
 * @typedef Continue
 * @type {object}
 * @property {string} aicontinue
 */

/**
 * @typedef ApiResult
 * @type {object}
 * @property {Query} query
 * @property {Continue} continue
 */

/**
 * @param {URLSearchParams} params
 */
async function fetchJSON(params) {
  const url = `${API}?${params.toString()}`;
  console.log(url);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function getAllImages() {
  let aicontinue = null;
  const allTitles = [];

  while (true) {
    const params = new URLSearchParams({
      action: "query",
      list: "allimages",
      ailimit: "500",
      format: "json",
    });

    if (aicontinue) params.set("aicontinue", aicontinue);

    /** @type {ApiResult} */
    const data = await fetchJSON(params);

    const batch = data.query.allimages.map((img) => img.title);
    allTitles.push(...batch);

    aicontinue = data.continue?.aicontinue;
    if (!aicontinue) break;

    console.log(`Collected ${allTitles.length} images so far...`);
  }

  return allTitles;
}

/**
 * @param {string[]} array
 * @param {number} size
 */
function chunk(array, size) {
  const result = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
}

/**
 * @param {string[]} titles
 */
async function fetchImageDetails(titles) {
  const results = [];

  const batches = chunk(titles, 50);

  for (let i = 0; i < batches.length; i++) {
    const batch = batches[i];

    const params = new URLSearchParams({
      action: "query",
      prop: "categories|imageinfo",
      titles: batch.join("|"),
      cllimit: "max",
      iiprop: "url|size|mime|sha1",
      format: "json",
      origin: "*",
    });

    /** @type {ApiResult} */
    const data = await fetchJSON(params);

    for (const page of Object.values(data.query.pages)) {
      const imageinfo = page.imageinfo?.[0];

      results.push({
        title: page.title,
        categories: (page.categories || []).map((c) => c.title),
        url: imageinfo?.url || null,
        size: imageinfo?.size || null,
        mime: imageinfo?.mime || null,
        sha1: imageinfo?.sha1 || null,
      });
    }

    console.log(`Processed batch ${i + 1}/${batches.length}`);
  }

  return results;
}

async function main() {
  console.log("Fetching image list...");
  const images = await getAllImages();

  console.log(`Total images: ${images.length}`);
  console.log("Fetching metadata...");

  const data = await fetchImageDetails(images);

  console.log(`Done. Retrieved ${data.length} entries`);

  // Example output
  console.log(data);

  // Optional: save to file
}

main().catch(console.error);
