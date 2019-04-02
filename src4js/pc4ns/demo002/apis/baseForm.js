import { WeaTools } from 'ecCom';

// 会的应用设置基础数据
export const getBaseForm = params => {
  return WeaTools.callApi('/api/system/newdemo/getFormDemo', 'GET', params);
};

// 保存会议应用设置信息
export const doSaveBaseSet = params => {
  return WeaTools.callApi('/api/meeting/set/doSaveBaseSet', 'POST', params);
};