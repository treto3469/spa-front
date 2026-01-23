<template>
  <v-autocomplete
      v-model="selectedElements"
      :items="items" :label="label"
      :multiple="multiple" :dense="dense"
      :chips="chips" :deletable-chips="deletableChips"
      :small-chips="smallChips" :rules="rules"
      :item-text="itemText" :item-value="itemValue"
      :placeholder="placeholder" :readonly="readonly"
      :append-outer-icon="appendOuterIcon"
      :hint="hint" :persistent-hint="persistentHint"
      :search-input.sync="search"
      outlined return-object
      @click="emit($event)" @change="emit($event)"
      @click:append-outer="$emit('append-outer')"
  >
    <template v-slot:prepend-item
              v-if="multiple && items.length > 0 && (search === '' || search === null)">
      <v-list-item ripple @click="toggle">
        <v-list-item-action>
          <v-icon :color="selectedElements.length > 0 ? 'indigo darken-4' : ''">
            {{ icon }}
          </v-icon>
        </v-list-item-action>
        <v-list-item-content>
          <v-list-item-title>
            {{ $t('general.text.selectAll') }}
          </v-list-item-title>
        </v-list-item-content>
      </v-list-item>
      <v-divider class="mt-2"/>
    </template>
    <template #selection="{ item, index }">
      <v-chip v-if="index < 2">
        <span>{{ item[itemText] }}</span>
      </v-chip>
      <span v-if="index === 2" class="grey--text caption">(+{{ selectedElements.length - 2 }} others)</span>
    </template>
  </v-autocomplete>
</template>

<script>

export default {
  name: 'v-autocomplete-select-all',
  model: {prop: 'value', event: 'input'},
  props: {
    value: {
      type: [Array, Object],
      default: null
    },
    items: {
      type: Array,
      default: () => []
    },
    label: {
      type: String,
      default: ''
    },
    multiple: {
      type: Boolean,
      default: false
    },
    dense: {
      type: Boolean,
      default: false
    },
    chips: {
      type: Boolean,
      default: false
    },
    deletableChips: {
      type: Boolean,
      default: false
    },
    smallChips: {
      type: Boolean,
      default: false
    },
    persistentHint: {
      type: Boolean,
      default: false
    },
    readonly: {
      type: Boolean,
      default: false
    },
    itemValue: {
      type: String,
      default: null
    },
    hint: {
      type: String,
      default: null
    },
    itemText: {
      type: String,
      default: null
    },
    placeholder: {
      type: String,
      default: null
    },
    appendOuterIcon: {
      type: String,
      default: null
    },
    rules: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      search: ''
    };
  },
  methods: {
    emit($event) {
      if (!($event instanceof MouseEvent)) {
        this.$emit('input', $event);
      }
    },
    toggle() {
      this.$nextTick(() => {
        if (this.likesAll) {
          this.emit([]);
        } else {
          this.emit(this.items.slice());
        }
      });
    },
  },
  computed: {
    selectedElements: {
      get() {
        if (!this.value) {
          return [];
        }
        return this.value;
      },
      set() {
        this.$emit('input', this.value);
      }
    },
    likesAll() {
      return this.selectedElements.length === this.items.length;
    },
    likesSome() {
      return this.selectedElements.length > 0 && !this.likesAll;
    },
    icon() {
      if (this.likesAll) {
        return 'mdi-close-box';
      }
      if (this.likesSome) {
        return 'mdi-minus-box';
      }
      return 'mdi-checkbox-blank-outline';
    },
  }
};
</script>