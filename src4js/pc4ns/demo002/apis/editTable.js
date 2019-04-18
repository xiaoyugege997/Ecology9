import { WeaTools } from 'ecCom';

// 获取高级搜索条件
export const getCondition = params => {
  return WeaTools.callApi('/api/system/newdemo/workFlowConditionDemo', 'GET', params);
};

// 获取table数据
export const getTableDatas = params => {
  return WeaTools.callApi('/api/system/newdemo/workFlowWeaTableDemo', 'GET', params);
};

// 获取新增编辑弹框form数据
export const getDialogCondition = params => {
  return WeaTools.callApi('api/system/newdemo/workFlowFormDemo', 'GET', params);
};

// 新增保存
export const doAdd = params => {
  return WeaTools.callApi('/api/system/newdemo/workFlowAddDemo', 'POST', params);
};

// 编辑保存
export const doEdit = params => {
  return WeaTools.callApi('/api/system/newdemo/workFlowEditDemo', 'POST', params);
};
  
// 删除
export const doDel = params => {
  return WeaTools.callApi('/api/system/newdemo/workFlowDelDemo', 'POST', params);
};