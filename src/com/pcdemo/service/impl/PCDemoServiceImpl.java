package com.pcdemo.service.impl;

import com.engine.core.impl.Service;
import com.engine.demo.cmd.formdemo.SaveFormDemoCmd;
import com.pcdemo.cmd.formdemo.DeleteFormDemoCmd;
import com.pcdemo.cmd.formdemo.GetFormDemoCmd;
import com.pcdemo.cmd.formdemo.UpdateFormDemoCmd;
import com.pcdemo.cmd.reportdemo.GetRadioAndEchartDemoCmd;
import com.pcdemo.cmd.weatab.GetWeaTabDemoCmd;
import com.pcdemo.cmd.weatable.GetConditionDemoCmd;
import com.pcdemo.cmd.weatable.GetWeaTableDemoCmd;
import com.pcdemo.cmd.weatree.GetWeaTreeDemoCmd;
import com.pcdemo.cmd.workflowanlademo.WorkFlowAnalConditionDemoCmd;
import com.pcdemo.cmd.workflowanlademo.WorkFlowAnalDataDemoCmd;
import com.pcdemo.cmd.workflowdemo.*;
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
        return commandExecutor.execute(new com.engine.demo.cmd.formdemo.GetFormDemoCmd(user,params));
    }

    @Override
    public Map<String, Object> saveFormDemo(Map<String, Object> params) {
        return commandExecutor.execute(new SaveFormDemoCmd(user,params));
    }

    @Override
    public Map<String, Object> updateFormDemo(Map<String, Object> params) {
        return commandExecutor.execute(new UpdateFormDemoCmd(user,params));
    }

    @Override
    public Map<String, Object> deleteFormDemo(Map<String, Object> params) {
        return commandExecutor.execute(new DeleteFormDemoCmd(user,params));
    }

    @Override
    public Map<String, Object> getRadioAndEchartDemo(Map<String, Object> params) {
        return commandExecutor.execute(new GetRadioAndEchartDemoCmd(user,params));
    }

    @Override
    public Map<String, Object> getConditionDemo(Map<String, Object> params) {
        return commandExecutor.execute(new GetConditionDemoCmd(user,params));
    }

    @Override
    public Map<String, Object> getWeaTableDemo(Map<String, Object> params) {
        return commandExecutor.execute(new GetWeaTableDemoCmd(user,params));
    }

    @Override
    public Map<String, Object> getWeaTreeDemo(Map<String, Object> params) {
        return commandExecutor.execute(new GetWeaTreeDemoCmd(user,params));
    }

    @Override
    public Map<String, Object> getWeaTabDemo(Map<String, Object> params) {
        return commandExecutor.execute(new GetWeaTabDemoCmd(user,params));
    }

    @Override
    public Map<String, Object> workFlowConditionDemo(Map<String, Object> params) {
        return commandExecutor.execute(new WorkFlowConditionDemoCmd(user,params));
    }

    @Override
    public Map<String, Object> workFlowWeaTableDemo(Map<String, Object> params) {
        return commandExecutor.execute(new WorkFlowWeaTableDemoCmd(user,params));
    }

    @Override
    public Map<String, Object> workFlowAddDemo(Map<String, Object> params) {
        return commandExecutor.execute(new WorkFlowAddDemoCmd(user,params));
    }

    @Override
    public Map<String, Object> workFlowDelDemo(Map<String, Object> params) {
        return commandExecutor.execute(new WorkFlowDelDemoCmd(user,params));
    }

    @Override
    public Map<String, Object> workFlowEditDemoCmd(Map<String, Object> params) {
        return commandExecutor.execute(new WorkFlowEditDemoCmd(user,params));
    }

    @Override
    public Map<String, Object> workFlowFormDemo(Map<String, Object> params) {
        return commandExecutor.execute(new WorkFlowFormDemoCmd(user,params));
    }

    @Override
    public Map<String, Object> workFlowAnalConditionDemo(Map<String, Object> params) {
        return commandExecutor.execute(new WorkFlowAnalConditionDemoCmd(user,params));
    }

    @Override
    public Map<String, Object> workFlowAnalDataDemo(Map<String, Object> params) {
        return commandExecutor.execute(new WorkFlowAnalDataDemoCmd(user,params));
    }
}
