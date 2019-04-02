package com.pcdemo.cmd.formdemo;

import com.engine.common.biz.AbstractCommonCommand;
import com.engine.common.entity.BizLogContext;
import com.engine.core.interceptor.CommandContext;
import weaver.conn.RecordSet;
import weaver.general.Util;
import weaver.hrm.User;

import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

/*
 * @Author      :wyl
 * @Date        :2019/3/22  15:02
 * @Version 1.0 :
 * @Description :保存表单数据
 **/
public class SaveFormDemoCmd extends AbstractCommonCommand<Map<String,Object>> {

    public SaveFormDemoCmd(User user, Map<String, Object> params) {
        this.user = user;
        this.params = params;
    }

    @Override
    public BizLogContext getLogContext() {
        return null;
    }

    @Override
    public Map<String, Object> execute(CommandContext commandContext) {

        Map<String,Object> apidatas  = new HashMap<>();

        /**
         * 判断用户是否登录，未登录直接return
         */
        if (null == user){
            apidatas.put("hasRight", false);
            return apidatas;
        }

        /**
         * 获取表单页面参数
         * 这里只取了两个表单的参数
         */
        String input =  Util.null2String(params.get("input"));
        String inputNumber =  Util.null2String(params.get("inputNumber"));

        /**
         * 数据库操作的工具类
         */
        RecordSet recordSet = new RecordSet();

        String sql = "insert into ECOLOGY_PC_DEMO  values (?,? )";
        recordSet.executeUpdate(sql,UUID.randomUUID().toString(),input,inputNumber);

        apidatas.put("api_status",true);
        apidatas.put("hasRight", true);
        return apidatas;
    }
}
