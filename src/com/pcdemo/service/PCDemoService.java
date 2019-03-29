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
}
