# Vue Formik Nuxt 3 Example

Example Nuxt 3 app using [vue-formik](https://www.npmjs.com/package/vue-formik) and [vue-formik-nuxt3](https://www.npmjs.com/package/vue-formik-nuxt3).

## Setup

From repo root (with pnpm workspace):

```bash
pnpm install
cd vue-formik-nuxt3-example
pnpm dev
```

Or standalone (install published packages):

```bash
pnpm add vue-formik vue-formik-nuxt3
pnpm dev
```

## Usage

The app demonstrates:

- **FormikForm**, **FormInput**, **FormTextArea**, **FormSelectField** (registered globally by the module)
- **useFormik** and **useFieldArray** from `vue-formik`
- Dynamic field array (contacts) with add/remove

Open [http://localhost:3000](http://localhost:3000) after running `pnpm dev`.
