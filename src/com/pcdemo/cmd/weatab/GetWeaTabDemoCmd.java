package com.pcdemo.cmd.weatab;

import com.engine.common.biz.AbstractCommonCommand;
import com.engine.common.entity.BizLogContext;
import com.engine.core.interceptor.CommandContext;
import weaver.hrm.HrmUserVarify;
import weaver.hrm.User;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/*
 * @Author      :wyl
 * @Date        :2019/4/4  9:16
 * @Version 1.0 :
 * @Description :
 **/
public class GetWeaTabDemoCmd extends AbstractCommonCommand<Map<String,Object>> {

    public GetWeaTabDemoCmd(User user, Map<String,Object> params) {
        this.user = user;
        this.params = params;
    }


    @Override
    public BizLogContext getLogContext() {
        return null;
    }

    @Override
    public Map<String, Object> execute(CommandContext commandContext) {

        Map<String, Object> apidatas = new HashMap<String, Object>();
        if(!HrmUserVarify.checkUserRight("LogView:View", user)){
            apidatas.put("hasRight", false);
            return apidatas;
        }

        apidatas.put("hasRight", true);

        //tab分页组
        List<Map<String,Object>> list = new ArrayList<>();

        //每个tab页
        Map<String,Object> tab1 = new HashMap<>();
        tab1.put("color","#000000");
        tab1.put("groupid","flowAll");
        tab1.put("showcount",true);
        tab1.put("title","全部");
        tab1.put("viewcondition",0);
        list.add(tab1);

        Map<String,Object> tab2 = new HashMap<>();
        tab2.put("color","#flowNew");
        tab2.put("groupid","flowNew");
        tab2.put("showcount",true);
        tab2.put("title","未读");
        tab2.put("viewcondition",1);
        list.add(tab2);

        Map<String,Object> tab3 = new HashMap<>();
        tab3.put("color","#fea468");
        tab3.put("groupid","flowRes");
        tab3.put("showcount",true);
        tab3.put("title","反馈");
        tab3.put("viewcondition",2);
        list.add(tab3);

        Map<String,Object> tab4 = new HashMap<>();
        tab4.put("color","#9766fd");
        tab4.put("groupid","flowOver");
        tab4.put("showcount",true);
        tab4.put("title","超时");
        tab4.put("viewcondition",3);
        list.add(tab4);

        Map<String,Object> tab5 = new HashMap<>();
        tab5.put("color","#000000");
        tab5.put("groupid","flowSup");
        tab5.put("showcount",true);
        tab5.put("title","被督办");
        tab5.put("viewcondition",0);
        list.add(tab5);

        //设置每个tab页显示的数据
        Map<String,String> topTabCount = new HashMap<>();
        topTabCount.put("flowAll","120");
        topTabCount.put("flowNew","112");
        topTabCount.put("flowOver","0");
        topTabCount.put("flowRes","8");
        topTabCount.put("flowSup","0");

        apidatas.put("weaTab",list);
        apidatas.put("topTabCount",topTabCount);

        return apidatas;
    }
}
