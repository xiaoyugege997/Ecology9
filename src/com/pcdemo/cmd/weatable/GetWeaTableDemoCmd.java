package com.pcdemo.cmd.weatable;

import com.cloudstore.eccom.constant.WeaBoolAttr;
import com.cloudstore.eccom.pc.table.WeaTable;
import com.cloudstore.eccom.pc.table.WeaTableColumn;
import com.cloudstore.eccom.result.WeaResultMsg;
import com.engine.common.biz.AbstractCommonCommand;
import com.engine.common.entity.BizLogContext;
import com.engine.core.interceptor.CommandContext;
import org.apache.commons.lang.StringUtils;
import weaver.general.PageIdConst;
import weaver.general.Util;
import weaver.hrm.HrmUserVarify;
import weaver.hrm.User;

import java.util.HashMap;
import java.util.Map;

/*
 * @Author      :wyl
 * @Date        :2019/3/29  16:51
 * @Version 1.0 :
 * @Description :weatable 的使用方式
 **/
public class GetWeaTableDemoCmd extends AbstractCommonCommand<Map<String,Object>> {

    public GetWeaTableDemoCmd(User user, Map<String,Object> params) {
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

        //返回消息结构体
        WeaResultMsg result = new WeaResultMsg(false);

        try {
            String pageID = "9648542d-b0bf-4894-b4f6-079c475cef28";
            String pageUid = pageID + "_" + user.getUID();
            String pageSize = PageIdConst.getPageSize(pageID, user.getUID());
            String sqlwhere = " 1=1 ";

            //新建一个weatable
            WeaTable table = new WeaTable();
            table.setPageUID(pageUid);
            table.setPageID(pageID);
            table.setPagesize(pageSize);


            String fileds = "id,demo_input,demo_textarea,demo_select,demo_password";
            table.setBackfields(fileds);

            //搜索条件,这里可以放高级搜索的的条件，目前示例写一个
            String input =  Util.null2String(params.get("input"));
            if (StringUtils.isNotBlank(input)) {
                sqlwhere += " and demo_input = '" + input + "' ";
            }


            table.setSqlform(" ECOLOGY_PC_DEMO");
            table.setSqlwhere(sqlwhere);
            table.setSqlorderby("id");
            table.setSqlprimarykey("id");
            table.setSqlisdistinct("false");

            table.getColumns().add(new WeaTableColumn("id").setDisplay(WeaBoolAttr.FALSE));   //设置为不显示
            table.getColumns().add(new WeaTableColumn("20%", "文本一", "demo_input","demo_input"));
            table.getColumns().add(new WeaTableColumn("20%", "文本二", "demo_textarea","demo_textarea"));
            table.getColumns().add(new WeaTableColumn("20%", "文本三", "demo_select","demo_select"));
            //设置transmethod,即将该字段传入transmethod方法中可得到相关的返回值。
            table.getColumns().add(new WeaTableColumn("20%", "文本四(带transmethod)", "demo_password","demo_password","com.engine.demo.cmd.weatable.WeaTableTransMethod"));

            result.putAll(table.makeDataResult());
            result.success();
            apidatas = result.getResultMap();


        } catch (Exception e) {
            e.printStackTrace();
        }


        apidatas.put("hasRight", true);
        apidatas.put("api_status", true);

        return apidatas;
    }
}
