import classNames from "classnames";


const blockClCache: Map<string, Map<string, (classes?: ClassNamesObject) => string>> = new Map();

type ClassNamesObject = Record<string, string | number | boolean | undefined | null>;
type ClassNamesFunction = (classes?: ClassNamesObject) => string;

function createBlockCl(name: string, styles?: CSSModuleClasses): ClassNamesFunction {
  let namesToFnCache = blockClCache.get(name);
  let cachedFn: ((classes?: ClassNamesObject) => string) | undefined;
  if (namesToFnCache) {
    cachedFn = namesToFnCache.get(name);
  } else {
    namesToFnCache = new Map();
    blockClCache.set(name, namesToFnCache);
  }

  if (!cachedFn) {
    function getMangledName(name: string): string {
      if (!styles) return name;

      const mangledName = styles[name];
      if (!mangledName) {
        // console.warn(`no style mapping for ${name}`);
      }
      return mangledName;
    }

    cachedFn = function (classes?: ClassNamesObject): string {
      classes = Object.fromEntries(Object.entries(classes || {}).filter(([_key, value]) => value != null).map(([key, value]) => {
        let fullName = `${name}--${key}`;
        const valueType = typeof value;
        if (valueType === "string" || valueType === "number") {
          fullName = `${fullName}-${value}`;
          value = true;
        }
        return [getMangledName(fullName), value];
      }));
      return classNames(getMangledName(name), classes);
    };

    namesToFnCache.set(name, cachedFn);
  } else {
    // console.log("createBlockCl cache hit");
  }

  return cachedFn;
}

type Indexable = { [key: string]: ClassNamesFunction; };
type Block = ClassNamesFunction & Indexable;

export function createBlock(name: string, style?: CSSModuleClasses): Block {
  const blockFn = createBlockCl(name, style);

  const fnCache = new Map<string, ClassNamesFunction>();

  const proxy = new Proxy(blockFn, {
    get(target, prop, receiver): ClassNamesFunction {
      if (typeof prop === "symbol") return Reflect.get(target, prop, receiver);
      if (fnCache.has(prop)) {
        return fnCache.get(prop)!;
      }
      if (prop.match(/^[A-Z]/)) {
        const subBlockFn: ClassNamesFunction = createBlockCl(`${name}-${prop}`, style);
        fnCache.set(prop, subBlockFn);
        return subBlockFn;
      } else {
        return Reflect.get(target, prop, receiver);
      }
    },
  });

  return proxy as Block;
}
