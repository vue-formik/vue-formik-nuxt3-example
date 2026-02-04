<template>
  <div class="max-w-xl mx-auto">
    <h1 class="text-2xl font-bold mb-6">
      Vue Formik + Nuxt 3 Example
    </h1>

    <FormikForm class="space-y-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      <FormInput
        name="name"
        label="Name *"
        type="text"
        placeholder="Your name"
      />
      <FormInput
        name="email"
        label="Email *"
        type="email"
        placeholder="you@example.com"
      />

      <fieldset class="space-y-2">
        <legend class="font-medium">
          Contacts
        </legend>
        <ol v-for="(_, index) in formik.values.contacts" :key="index" class="flex gap-2 items-end">
          <li class="flex-1">
            <FormInput
              :name="`contacts[${index}].code`"
              type="tel"
              placeholder="Code"
            />
          </li>
          <li class="flex-1">
            <FormInput
              :name="`contacts[${index}].number`"
              type="tel"
              placeholder="Number"
            />
          </li>
          <li>
            <button
              type="button"
              class="px-3 py-1.5 text-sm rounded border border-red-300 text-red-700 hover:bg-red-50 disabled:opacity-50"
              :disabled="formik.values.contacts.length <= 1"
              @click="() => fieldArray.pop('contacts', index)"
            >
              Remove
            </button>
          </li>
        </ol>
        <button
          type="button"
          class="text-sm px-3 py-1.5 rounded border border-gray-300 bg-gray-100 hover:bg-gray-200"
          @click="() => fieldArray.push('contacts', { code: '', number: '' })"
        >
          Add contact
        </button>
      </fieldset>

      <FormSelectField
        name="country"
        label="Country"
        :options="countryOptions"
        placeholder="Select country"
      />
      <FormTextArea
        name="message"
        label="Message"
        placeholder="Your message"
        rows="3"
      />

      <div class="flex gap-2 pt-2">
        <button
          type="submit"
          class="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
        >
          Submit
        </button>
        <button
          type="reset"
          class="px-4 py-2 rounded border border-gray-300 hover:bg-gray-100"
          :disabled="!formik.isDirty.value"
          @click="() => formik.reset({ keepTouched: false })"
        >
          Reset
        </button>
      </div>
    </FormikForm>

    <div class="mt-6 rounded-lg border border-gray-200 bg-white p-4 text-sm overflow-auto">
      <pre class="text-xs">{{ JSON.stringify({
        values: formik.values,
        errors: formik.errors,
        touched: formik.touched,
        isValid: formik.isValid.value,
        isDirty: formik.isDirty.value,
      }, null, 2) }}</pre>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useFormik, useFieldArray } from 'vue-formik'
import { provide } from 'vue'
import * as yup from 'yup'

const initialValues = {
  name: '',
  email: '',
  contacts: [{ code: '', number: '' }] as Array<{ code: string; number: string }>,
  country: '',
  message: '',
}

const validationSchema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  contacts: yup.array().of(yup.object({
    code: yup.string().required('Code is required'),
    number: yup.string().required('Number is required'),
  })),
  country: yup.string().required('Country is required'),
  message: yup.string().required('Message is required'),
})

const formik = useFormik({
  initialValues,
  yupSchema: validationSchema,
  onSubmit(values) {
    alert(JSON.stringify(values, null, 2))
  },
})

const fieldArray = useFieldArray(formik)
provide('formik', formik)

const countryOptions = [
  { label: 'United States', value: 'US' },
  { label: 'United Kingdom', value: 'UK' },
  { label: 'Canada', value: 'CA' },
]
</script>
