package com.engine.demo.demo08.service;

import java.util.Map;

public interface DemoService08 {

    /**
     * 获取数据
     * @param params
     * @return
     */
    Map<String, Object> WeaReportDemo(Map<String, Object> params);

    /**
     * 获取条件
     * @param params
     * @return
     */
    Map<String, Object> WeaReportConditionDemo(Map<String, Object> params);
}
