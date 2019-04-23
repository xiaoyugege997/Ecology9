package com.engine.demo.demo08.service.impl;

import com.engine.core.impl.Service;
import com.engine.demo.demo08.cmd.WeaReportConditionDemoCmd;
import com.engine.demo.demo08.cmd.WeaReportDemoCmd;
import com.engine.demo.demo08.service.DemoService08;

import java.util.Map;

/*
 * @Author      :wyl
 * @Date        :2019/4/23  10:14
 * @Version 1.0 :
 * @Description :
 **/
public class DemoServiceImpl08 extends Service implements DemoService08 {
    @Override
    public Map<String, Object> WeaReportDemo(Map<String, Object> params) {
        return commandExecutor.execute(new WeaReportDemoCmd(user,params));
    }

    @Override
    public Map<String, Object> WeaReportConditionDemo(Map<String, Object> params) {
        return commandExecutor.execute(new WeaReportConditionDemoCmd(user,params));
    }
}
