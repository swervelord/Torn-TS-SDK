import {
  MANUAL_MODEL_NAMES2,
  decodeManualModel2
} from "./index-1pm4jm11.js";
var __defProp = Object.defineProperty;
var __returnValue = (v) => v;
function __exportSetter(name, newValue) {
  this[name] = __returnValue.bind(null, newValue);
}
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, {
      get: all[name],
      enumerable: true,
      configurable: true,
      set: __exportSetter.bind(all, name)
    });
};

// src/generated/models.ts
var exports_models = {};

// src/models/manual.ts
var exports_manual = {};
__export(exports_manual, {
  DynamicValue: () => DynamicValue2
});

// src/models.ts
var exports_models2 = {};
__export(exports_models2, {
  MANUAL_MODEL_NAMES: () => MANUAL_MODEL_NAMES2,
  decodeManualModel: () => decodeManualModel2,
  generated: () => exports_models,
  manual: () => exports_manual
});

// src/models/manual-values.ts
function asI64(value) {
  if (typeof value !== "bigint" && (typeof value !== "number" || !Number.isInteger(value)))
    return;
  const integer = typeof value === "bigint" ? value : BigInt(value);
  return integer >= -(1n << 63n) && integer <= (1n << 63n) - 1n ? value : undefined;
}
function asStr(value) {
  return typeof value === "string" ? value : undefined;
}
function get(value, field) {
  return value !== null && typeof value === "object" && !Array.isArray(value) && Object.hasOwn(value, field) ? value[field] : undefined;
}
var DynamicValue = Object.freeze({ asI64, asStr, get });

// src/models/manual.ts
var DynamicValue2 = DynamicValue;
export { exports_models, exports_manual, exports_models2 };

//# debugId=1B08848D594E520364756E2164756E21
//# sourceMappingURL=index-w0mhqpwy.js.map
