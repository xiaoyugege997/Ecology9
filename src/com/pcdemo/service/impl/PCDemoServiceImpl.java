package com.pcdemo.service.impl;

import com.engine.core.impl.Service;
import com.engine.demo.cmd.formdemo.SaveFormDemoCmd;
import com.pcdemo.cmd.GetFormDemoCmd;
import com.pcdemo.service.PCDemoService;


import java.util.Map;

/*
 * @Author      :wyl
 * @Date        :2019/3/21  17:49
 * @Version 1.0 :
 * @Description :
 **/
public class PCDemoServiceImpl extends Service implements PCDemoService {

    @Override
    public Map<String, Object> getFormDemo(Map<String, Object> params) {
        return commandExecutor.execute(new GetFormDemoCmd(user,params));
    }

    @Override
    public Map<String, Object> saveFormDemo(Map<String, Object> params) {
        return commandExecutor.execute(new SaveFormDemoCmd(user,params));
    }

}
