import moment from 'moment';
import repeatedElement from '@/mixins/repeatedElement';
import {mapActions, mapGetters, mapMutations, mapState} from 'vuex';

export default {
    mixins: [repeatedElement],
    data() {
        return {
            item: '',
            oldStateItem: {},
        };
    },
    methods: {
        ...mapActions({
            showLoading: 'general/showLoading',
            hideLoading: 'general/hideLoading',
            createProjectTasks: 'projectsTask/createProjectTasks',
            editProjectTasks: 'projectsTask/editProjectTasks',
            deleteProjectTasks: 'projectsTask/deleteProjectTasks',
            closeBillsMaterials: 'projectsBill/closeBillsMaterials',
            copyItem: 'projectsTask/copyItem',
            reset: 'projectsTask/reset'
        }),
        ...mapMutations({
            addOrEdit: 'projectsTask/addOrEdit',
            cancel: 'projectsTask/cancel',
        }),
        editItem(item) {
            this.editOrAdd = true;
            this.itemSelected = item;
            this.$store.commit('projectsBill/SET_BILL_MATERIAL_LIST', item);
            this.oldStateItem = {...item};
        },
        closeView() {
            this.closeBillsMaterials();
            this.cancel(this.oldStateItem);
            this.$refs.form.resetValidation();
            this.tabs = 0;
        },
        deleteItemDialog() {
            this.showLoading();
            this.deleteProjectTasks(this.item.id);
            this.item = '';
            this.dialog = false;
        },
        deleteItem(item) {
            this.dialog = true;
            this.item = item;
        },
        closeTask() {
            this.showLoading();
            this.itemSelected.taskStatus = 'Closed';
            this.editProjectTasks(this.itemSelected);
        },
        save() {
            this.itemSelected.costCurrency = this.defaultCurrency;
            this.itemSelected.project = this.cycleSelected.project;
            if (!this.repeatedElement(this.itemSelected, this.projectTaskList, ['title'], 'projectsTask')) {
                this.closeBillsMaterials();
                this.showLoading();
                this.itemSelected.id === '' || this.itemSelected.id === undefined ?
                    this.createProjectTasks(this.itemSelected) :
                    this.editProjectTasks(this.itemSelected);
                setTimeout(() => {
                    this.$refs.form.resetValidation();
                    this.tabs = 0;
                }, 1000);
            }
        },
        operationSGPA(data) {
            this.itemSelected.operationGroup = {description: data.operationGroup};
            this.itemSelected.operationState = {description: data.operationState};
            this.itemSelected.operationType = {description: data.operationType};
            this.itemSelected.operationCode = data.operationCode;
        },
        appointments(item) {
            this.$store.commit('appointment/SET_APPOINTMENT_LIST', item);
        },
        expectedTimeWork() {
            if (this.itemSelected.expectedEndDate !== null && this.itemSelected.expectedStartDate !== null) {
                const hours = moment
                    .duration(moment(this.itemSelected.expectedEndDate).diff(this.itemSelected.expectedStartDate))
                    .asDays();
                this.itemSelected.expectedTime = (hours + 1) * 8;
            }
        },
        autoCalculateAreaTotal() {
            this.itemSelected.planArea =
                this.itemSelected.locationList.reduce((total, item) => total += parseFloat(item.planArea), 0).toFixed(3);
        }
    },
    watch: {
        'itemSelected.locationList': 'autoCalculateAreaTotal'
    },
    computed: {
        ...mapGetters({
            sgpa: 'general/sgpa',
            defaultCurrency: 'general/defaultCurrency',
            fieldTaskList: 'fieldTask/fieldTaskList',
            allOperations: 'integration/allOperations',
            unitsList: 'units/unitsList',
            projectTaskList: 'projectsTask/projectTaskList',
            startDateRule: 'projectsTask/startDateRule',
            endDateRule: 'projectsTask/endDateRule',
            headers: 'projectsTask/headers',
            priorityTaskEnum: 'projectsTask/priorityTaskEnum',
            taskStatusEnum: 'projectsTask/taskStatusEnum',
            addButton: 'projectsTask/addButton',
            cycleSelected: 'projectsTask/cycleSelected',
            requireRules: 'general/requireRules',
            lengthRules: 'general/lengthRules',
            optionsDate: 'general/options',
            intThanZeroRule: 'general/intThanZeroRule',
            dynamicRules: 'general/dynamicRules',
        }),
        ...mapState({
            editOrAddState: (state) => state.projectsTask.editOrAdd,
            completeTaskState: (state) => state.projectsTask.completeTask,
            itemSelectedState: (state) => state.projectsTask.itemSelected
        }),
        editOrAdd: {
            get() {
                return this.editOrAddState;
            },
            set(value) {
                this.$store.commit('projectsTask/SET_EDIT_OR_ADD', {value});
            }
        },
        completeTask: {
            get() {
                return this.completeTaskState;
            },
            set(value) {
                this.$store.commit('projectsTask/SET_COMPLETE_TASK', {value});
            }
        },
        itemSelected: {
            get() {
                return this.itemSelectedState;
            },
            set(data) {
                this.$store.commit('projectsTask/SET_ITEM_SELECTED', {data});
            }
        },
        defaultUnit() {
            return this.unitsList.find((f) => f.code === 'ha');
        }
    },
}