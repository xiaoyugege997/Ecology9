
import { BaseFormStore } from './baseFoom';
import { BaseTableStore } from './baseTable';
import { EditTableStore } from './editTable';
import { ChartStore } from './chart';

module.exports = {
  baseFormStore: new BaseFormStore(),
  baseTableStore: new BaseTableStore(),
  editTableStore: new EditTableStore(),
  chartStore: new ChartStore(),
};
