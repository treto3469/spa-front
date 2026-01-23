<template>
  <v-text-field
      outlined dense placeholder=" "
      ref="input" :label="label"
      v-currency="options"
      :value="formattedValue"
      @input="onInput"
      @change="onChange"
      :class="{'currency-disabled':readonly}"
      :rules="rules"
  />
</template>

<script>
import {CurrencyDirective, setValue, getValue} from 'vue-currency-input';

export default {
  name: 'VCurrency',
  props: {
    value: {
      type: Number,
      default: null
    },
    label: String,
    readonly: Boolean,
    rules: {
      type: Array,
      default: () => []
    },
    options: {
      type: Object,
      default: () => ({
      })
    }
  },
  directives: {
    currency: CurrencyDirective
  },
  data() {
    return {
      formattedValue: null
    };
  },
  watch: {
    value(value) {
      this.setValue(value);
    }
  },
  mounted() {
    this.setValue(this.value);
  },
  methods: {
    setValue(value) {
      setValue(this.$refs.input, value);
    },
    onInput(value) {
      this.$emit('input', getValue(this.$refs.input));
      this.formattedValue = value;
    },
    onChange(value) {
      this.$emit('change', getValue(this.$refs.input));
      this.formattedValue = value;
    }
  }
};
</script>
