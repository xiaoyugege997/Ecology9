package com.pcdemo.cmd.formdemo;

import com.engine.common.biz.AbstractCommonCommand;
import com.engine.common.entity.BizLogContext;
import com.engine.core.interceptor.CommandContext;
import org.apache.commons.lang.StringUtils;
import weaver.conn.RecordSet;
import weaver.general.Util;
import weaver.hrm.HrmUserVarify;
import weaver.hrm.User;

import java.util.HashMap;
import java.util.Map;

/*
 * @Author      :wyl
 * @Date        :2019/4/2  13:58
 * @Version 1.0 :
 * @Description :更新数据
 **/
public class UpdateFormDemoCmd  extends AbstractCommonCommand<Map<String,Object>> {


    public UpdateFormDemoCmd(User user, Map<String,Object> params) {
        this.user = user;
        this.params = params;
    }

    @Override
    public BizLogContext getLogContext() {
        return null;
    }

    @Override
    public Map<String, Object> execute(CommandContext commandContext) {
        //一样的套路，熟悉的味道
        Map<String, Object> apidatas = new HashMap<String, Object>();
        if(!HrmUserVarify.checkUserRight("LogView:View", user)){
            apidatas.put("hasRight", false);
            return apidatas;
        }

        apidatas.put("hasRight", true);

        String id =  Util.null2String(params.get("id"));

        if(StringUtils.isBlank(id)){
            apidatas.put("msg","id为空");
            return apidatas;
        }

        //这里暂时只取一个值
        String input =  Util.null2String(params.get("input"));

        //执行sql语句
        RecordSet recordSet = new RecordSet();
        String sql = "update ECOLOGY_PC_DEMO set demo_input = ? where id = ?";
        Boolean flag = recordSet.executeUpdate(sql,input,id);

        apidatas.put("status",flag);
        return apidatas;
    }
}
