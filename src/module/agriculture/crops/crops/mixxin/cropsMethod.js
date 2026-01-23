import repeatedElement from '@/mixins/repeatedElement';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';

export default {
    mixins: [repeatedElement],
    data() {
        return {
            item: '',
            valid: false,
            dialog: false,
            valid1: false,
            valid2: false,
            cropSelected: null,
            colorPicker: false,
            dialogVariant: false,
            addVariantButton: true,
            dialogPhenotypes: false,
            cropsActivityList: false,
            addPhenotypesButton: true,
            oldStateItem: {},
            oldStateVariant: {},
            oldStatePhenotypes: {},
            modelStatePhenotypes: {phenologicalState: null, days: 0},
            hasWriter: this.$route.meta.hasWriter,
        };
    },
    methods: {
        ...mapActions({
            showLoading: 'general/showLoading',
            hideLoading: 'general/hideLoading',
            fetchListPhenotypes: 'phenotypes/fetchListPhenotypes',
            fetchListUnits: 'units/fetchListUnits',
            fetchListCrops: 'crops/fetchListCrops',
            createCrops: 'crops/createCrops',
            editCrops: 'crops/editCrops',
            deleteCrops: 'crops/deleteCrops',
            reset: 'crops/reset',
            addVariant: 'crops/addVariant',
            editVariant: 'crops/editVariant',
            deleteVariant: 'crops/deleteVariant',
            resetVariant: 'crops/resetVariant',
            showNotify: 'general/showNotify'
        }),
        ...mapMutations({
            addOrEdit: 'crops/addOrEdit',
            cancel: 'crops/cancel',
        }),
        closeView() {
            this.cancel(this.oldStateItem);
            this.$refs.form.reset();
        },
        save() {
            if (!this.repeatedElement(this.itemSelected, this.cropsList, ['cropName'], 'crops')) {
                this.showLoading();
                this.itemSelected.id === '' || this.itemSelected.id === undefined ?
                    this.createCrops(this.itemSelected) :
                    this.editCrops(this.itemSelected);
                setTimeout(() => this.$refs.form.reset(), 1000);
            }
        },
        // criteria
        saveItem() {
            if (this.addVariantButton) {
                const um = this.unitsList.find((f) => f.code === 'm');
                this.variant.cropSpacingUm = um;
                this.variant.rowSpacingUm = um;
                const listName = this.itemSelected.varietyList.filter((f) => f.name === this.variant.name);
                if (listName.length === 0) {
                    this.addVariant();
                } else {
                    this.showNotify({
                        text: this.$t('general.rules.repetedOne',
                            {attrib: this.$t('crops.fields.cropName'), val: this.variant.name}), type: 'error'
                    });
                    return;
                }
            }
            this.dialogVariant = false;
            this.addVariantButton = true;
            this.oldStateVariant = {};
            this.resetVariant();
        },
        editVariantItem(item) {
            this.dialogVariant = true;
            this.addVariantButton = false;
            this.oldStateVariant = JSON.parse(JSON.stringify(item));
            this.variant = item;
        },
        deleteVariantItem(item) {
            this.deleteVariant(item);
        },
        close() {
            if (!this.addVariantButton) {
                this.editVariant(this.oldStateVariant);
            }
            this.resetVariant();
            this.dialogVariant = false;
            this.addVariantButton = true;
            this.$refs.form1.resetValidation();
        },
        //Phenotypes
        savePhenotypesItem() {
            this.dialogPhenotypes = false;
            this.addPhenotypesButton = true;
            this.oldStatePhenotypes = {};
            const order = this.listPhenotypes
                .findIndex((i) => i.id === this.modelStatePhenotypes.phenologicalState.id);
            this.variant.phenologicalStateList.push({
                ...this.modelStatePhenotypes,
                order: order,
                idT: Math.random()
            });
            this.modelStatePhenotypes = {phenologicalState: null, days: 0};
        },
        editPhenotypesItem(item) {
            this.dialogPhenotypes = true;
            this.addPhenotypesButton = false;
            this.oldStatePhenotypes = JSON.parse(JSON.stringify(item));
            this.modelStatePhenotypes = item;
        },
        deletePhenotypesItem(item) {
            item.idT ?
                this.variant.phenologicalStateList =
                    this.variant.phenologicalStateList.filter((f) => f.idT !== item.idT) :
                this.variant.phenologicalStateList =
                    this.variant.phenologicalStateList.filter((f) => f.id !== item.id);
        },
        closePhenotypes() {
            this.dialogPhenotypes = false;
            this.addPhenotypesButton = true;
            this.oldStatePhenotypes = {};
            this.modelStatePhenotypes = {phenologicalState: null, days: 0};
        }
    },
    computed: {
        ...mapGetters({
            listPhenotypes: 'phenotypes/listPhenotypes',
            unitsList: 'units/unitsList',
            cropsList: 'crops/cropsList',
            cropTypes: 'crops/cropTypes',
            headers: 'crops/headers',
            headersVariant: 'crops/headersVariant',
            selectRule: 'general/selectRule',
            requireRules: 'general/requireRules',
            lengthRules: 'general/lengthRules',
            dynamicRules: 'general/dynamicRules',
            addButton: 'crops/addButton',
            headersPhenotypes: 'crops/headersPhenotypes',
        }),
        ...mapState({
            editOrAddState: (state) => state.crops.editOrAdd,
            itemSelectedState: (state) => state.crops.itemSelected,
            variantState: (state) => state.crops.variant
        }),
        editOrAdd: {
            get() {
                return this.editOrAddState;
            },
            set(value) {
                this.$store.commit('crops/SET_EDIT_OR_ADD', {value});
            }
        },
        itemSelected: {
            get() {
                return this.itemSelectedState;
            },
            set(data) {
                this.$store.commit('crops/SET_ITEM_SELECTED', {data});
            }
        },
        variant: {
            get() {
                return this.variantState;
            },
            set(data) {
                this.$store.commit('crops/SET_VARIANT_SELECTED', {data});
            }
        }
    }
}