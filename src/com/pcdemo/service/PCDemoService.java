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
}
