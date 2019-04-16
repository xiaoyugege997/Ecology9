package com.pcdemo.service;

import java.util.Map;

public interface PCDemoService {

    /**
     * 获取form表单
     * @param params
     * @return
     */
    Map<String, Object> getFormDemo(Map<String, Object> params);

    /**
     * 保存form表单
     * @param params
     * @return
     */
    Map<String, Object> saveFormDemo(Map<String, Object> params);

    /**
     * 保存form表单
     * @param params
     * @return
     */
    Map<String, Object> updateFormDemo(Map<String, Object> params);

    /**
     * 保存form表单
     * @param params
     * @return
     */
    Map<String, Object> deleteFormDemo(Map<String, Object> params);


    /**
     *获取WeaRadioGroup条件组和WeaEchart图表
     * @param params
     * @return
     */
    Map<String, Object> getRadioAndEchartDemo(Map<String, Object> params);

    /**
     *获取高级搜索条件
     * @param params
     * @return
     */
    Map<String, Object> getConditionDemo(Map<String, Object> params);

    /**
     *获取webtable的值
     * @param params
     * @return
     */
    Map<String, Object> getWeaTableDemo(Map<String, Object> params);


    /**
     *获取weatree的值
     * @param params
     * @return
     */
    Map<String, Object> getWeaTreeDemo(Map<String, Object> params);

    /**
     *获取weatree的值
     * @param params
     * @return
     */
    Map<String, Object> getWeaTabDemo(Map<String, Object> params);


    /**
     *
     *
     * 一个完整的示例，完整的wetale查询，包含高级搜索条件
     *
     */

    /**
     *获取高级搜索条件
     * @param params
     * @return
     */
    Map<String, Object> workFlowConditionDemo(Map<String, Object> params);

    /**
     *获取webtable的值
     * @param params
     * @return
     */
    Map<String, Object> workFlowWeaTableDemo(Map<String, Object> params);

    /**
     * 增加webtable的值
     * @param params
     * @return
     */
    Map<String, Object> workFlowAddDemo(Map<String, Object> params);

    /**
     * 删除webtable的值
     * @param params
     * @return
     */
    Map<String, Object> workFlowDelDemo(Map<String, Object> params);

    /**
     * 编辑webtable的值
     * @param params
     * @return
     */
    Map<String, Object> workFlowEditDemoCmd(Map<String, Object> params);

    /**
     *
     * @param params
     * @return
     */
    Map<String, Object> workFlowFormDemo(Map<String, Object> params);

    /**
     *
     * 一个完整的报表
     *
     *
     */

    /**
     * 获取condition
     * @param params
     * @return
     */
    Map<String, Object> workFlowAnalConditionDemo(Map<String, Object> params);

    /**
     * 获取数据
     * @param params
     * @return
     */
    Map<String, Object> workFlowAnalDataDemo(Map<String, Object> params);
}
