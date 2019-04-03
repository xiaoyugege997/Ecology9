package com.pcdemo.cmd.weatree;

import com.engine.common.biz.AbstractCommonCommand;
import com.engine.common.entity.BizLogContext;
import com.engine.core.interceptor.CommandContext;
import com.pcdemo.bean.WeaTreeBean;
import weaver.hrm.HrmUserVarify;
import weaver.hrm.User;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/*
 * @Author      :wyl
 * @Date        :2019/4/3  14:19
 * @Version 1.0 :
 * @Description :
 **/
public class GetWeaTreeDemoCmd extends AbstractCommonCommand<Map<String,Object>> {

    public GetWeaTreeDemoCmd(User user, Map<String,Object> params) {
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

        /**
         * 设置根节点
         */
        WeaTreeBean weaTreeBean = new WeaTreeBean("1","1","一级节点","icon-coms-LargeArea");

        /**
         * 定义操作属性
         */
        List<Map<String,Object>> opts = new ArrayList<>();

        Map<String,Object> opt1 = new HashMap<>();
        opt1.put("type","edit");
        opts.add(opt1);

        Map<String,Object> opt2 = new HashMap<>();
        opt2.put("type","delete");
        opts.add(opt2);

        weaTreeBean.setOps(opts);

        /**
         * 设置子节点
         */
        List<WeaTreeBean> subList = new ArrayList<>();
        WeaTreeBean subTree1 = new WeaTreeBean("2","2","二级节点","icon-coms-LargeArea")
                .setPid("0")
                .setType("1")
                .setIsVirtual("0");
        subList.add(subTree1);

        WeaTreeBean subTree2 = new WeaTreeBean("3","3","二级节点","icon-coms-LargeArea")
                .setPid("0")
                .setType("1")
                .setIsVirtual("0");
        subList.add(subTree2);

        WeaTreeBean subTree3 = new WeaTreeBean("4","4","二级节点","icon-coms-LargeArea")
                .setPid("0")
                .setType("1")
                .setIsVirtual("0");
        subList.add(subTree3);

        weaTreeBean.setSubs(subList); //子节点

        apidatas.put("datas",weaTreeBean);
        return apidatas;
    }
}
