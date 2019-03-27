package com.pcdemo.cmd;

import com.api.browser.bean.SearchConditionGroup;
import com.api.browser.bean.SearchConditionItem;
import com.api.browser.bean.SearchConditionOption;
import com.api.browser.util.ConditionFactory;
import com.api.browser.util.ConditionType;
import com.engine.common.biz.AbstractCommonCommand;
import com.engine.common.entity.BizLogContext;
import com.engine.core.interceptor.CommandContext;
import weaver.conn.RecordSet;
import weaver.general.Util;
import weaver.hrm.HrmUserVarify;
import weaver.hrm.User;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/*
 * @Author      :wyl
 * @Date        :2019/3/21  15:51
 * @Version 1.0 :
 * @Description : 表单示例的demo
 **/
public class GetFormDemoCmd extends AbstractCommonCommand<Map<String,Object>> {

    public GetFormDemoCmd(User user, Map<String,Object> params) {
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
        apidatas.put("api_status", true);

        ConditionFactory conditionFactory = new ConditionFactory(user);

        List<SearchConditionItem> addItems = new ArrayList<SearchConditionItem>();

        List<SearchConditionGroup> addGroups = new ArrayList<SearchConditionGroup>();


        //文本框设置
        //SearchConditionItem demo_input = new SearchConditionItem(ConditionType.INPUT,"文本框",new String[]{"demo_input"});
        //创建SearchConditionItem工厂方法
        SearchConditionItem demo_input = conditionFactory.createCondition(ConditionType.INPUT,502327, "demo_input");
        demo_input.setColSpan(2);
        demo_input.setFieldcol(12);
        demo_input.setViewAttr(3);  //	 编辑权限  1：只读，2：可编辑， 3：必填   默认2
        demo_input.setLength(10);    //  设置输入长度
        demo_input.setLabel("文本输入框"); //设置文本值  这个将覆盖多语言标签的值
        demo_input.setRules("required"); //设置字段填入规则
        demo_input.setValue("我是默认值"); //这里设置数据的默认值，开发可以通过从数据库取出数据传入
        addItems.add(demo_input);

        //整数
        SearchConditionItem demo_inputnumber = conditionFactory.createCondition(ConditionType.INPUTNUMBER,502327, "demo_inputnumber");
        demo_inputnumber.setColSpan(2);
        demo_inputnumber.setFieldcol(12);
        demo_inputnumber.setViewAttr(3);  //
        demo_inputnumber.setLabel("数字输入框");
        demo_inputnumber.setRules("required"); //设置字段填入规则
        addItems.add(demo_inputnumber);


        //密码框设置
        SearchConditionItem demo_password = conditionFactory.createCondition(ConditionType.PASSWORD,502327,"demo_password");
        demo_password.setColSpan(2);
        demo_password.setFieldcol(12);
        demo_password.setViewAttr(3);
        demo_password.setLabel("密码输入框");
        demo_password.setRules("required");
        demo_password.setIsQuickSearch(true);
        demo_password.setValue("");
        addItems.add(demo_password);


        //密码框设置
        SearchConditionItem demo_inputsearch = conditionFactory.createCondition(ConditionType.INPUTSEARCH,502327,"demo_inputsearch");
        demo_inputsearch.setColSpan(2);
        demo_inputsearch.setFieldcol(12);
        demo_inputsearch.setViewAttr(3);
        demo_inputsearch.setLabel("带放大镜输入框");
        demo_inputsearch.setRules("required");
        demo_inputsearch.setIsQuickSearch(true);
        addItems.add(demo_inputsearch);

        //多行文本框设置
        SearchConditionItem demo_textarea = conditionFactory.createCondition(ConditionType.TEXTAREA,502327, "demo_textarea");
        demo_textarea.setColSpan(2);
        demo_textarea.setFieldcol(12);
        demo_textarea.setLabelcol(6);
        demo_inputsearch.setViewAttr(3);
        demo_textarea.setIsQuickSearch(true);
        demo_textarea.setLabel("多行文本框");
        addItems.add(demo_textarea);

        //联动组件
        //设置主值
        SearchConditionItem demo_selectlinkage = conditionFactory.createCondition(ConditionType.SELECT_LINKAGE,502327, "demo_selectlinkage");

        //设置选项值
        List<SearchConditionOption> selectlinkage_options = new ArrayList <>();  //设置联动
        selectlinkage_options.add(new SearchConditionOption("0","全部"));
        selectlinkage_options.add(new SearchConditionOption("1","今天",true));
        selectlinkage_options.add(new SearchConditionOption("2","本周"));
        selectlinkage_options.add(new SearchConditionOption("3","本年"));
        selectlinkage_options.add(new SearchConditionOption("4","上个月"));
        selectlinkage_options.add(new SearchConditionOption("5","上一年"));
        selectlinkage_options.add(new SearchConditionOption("6","指定日期范围"));
        demo_selectlinkage.setOptions(selectlinkage_options);

        //设置被联动出来的值
        SearchConditionItem demo_selectlinkage_0 = conditionFactory.createCondition(ConditionType.INPUT,502327,"demo_selectlinkage_0");
        SearchConditionItem demo_selectlinkage_1 = conditionFactory.createCondition(ConditionType.CHECKBOX,502327,"demo_selectlinkage_1");
        SearchConditionItem demo_selectlinkage_2 = conditionFactory.createCondition(ConditionType.RANGEPICKER,502327,new String[]{"start","end"});
        Map<String,SearchConditionItem> map1 = new HashMap<>();
        map1.put("1",demo_selectlinkage_0);
        map1.put("2",demo_selectlinkage_1);
        map1.put("6",demo_selectlinkage_2);

        demo_selectlinkage.setColSpan(2);
        demo_selectlinkage.setFieldcol(12);
        demo_selectlinkage.setLabelcol(6);
        demo_inputsearch.setViewAttr(3);
        demo_selectlinkage.setSelectLinkageDatas(map1);
        demo_selectlinkage.setLabel("联动组件");
        addItems.add(demo_selectlinkage);


        //日期格式
        SearchConditionItem demo_datepicker = conditionFactory.createCondition(ConditionType.DATEPICKER,502327,"demo_datepicker");
        demo_datepicker.setColSpan(2);
        demo_datepicker.setFieldcol(12);
        demo_datepicker.setLabelcol(6);
        demo_datepicker.setViewAttr(3);
        demo_datepicker.setIsQuickSearch(true);
        demo_datepicker.setLabel("日期");
        demo_datepicker.setRules("required");
        addItems.add(demo_datepicker);

        //日期组合
        SearchConditionItem demo_dategroup = conditionFactory.createCondition(ConditionType.DATE,502327,"demo_dategroup");
        demo_dategroup.setColSpan(2);
        demo_dategroup.setFieldcol(12);
        demo_dategroup.setLabelcol(6);
        demo_dategroup.setViewAttr(3);
        demo_dategroup.setIsQuickSearch(true);
        demo_dategroup.setLabel("日期组合");
        demo_dategroup.setRules("required");
        addItems.add(demo_dategroup);

        //日期区间
        SearchConditionItem demo_rangepicker = conditionFactory.createCondition(ConditionType.TIMEPICKER,502327,new String[]{"demo_rangepicker_1","demo_rangepicker_2"});
        demo_rangepicker.setColSpan(2);
        demo_rangepicker.setFieldcol(12);
        demo_rangepicker.setLabelcol(6);
        demo_rangepicker.setViewAttr(3);
        demo_rangepicker.setLabel("日期区间");
        demo_rangepicker.setRules("required");
        addItems.add(demo_rangepicker);

        //时间区间
        SearchConditionItem demo_timepicker = conditionFactory.createCondition(ConditionType.TIMERANGEPICKER,502327,new String[]{"demo_timepicker_1","demo_timepicker_2"});
        demo_timepicker.setColSpan(2);
        demo_timepicker.setFieldcol(12);
        demo_timepicker.setLabelcol(6);
        demo_timepicker.setViewAttr(3);
        demo_timepicker.setLabel("时间区间");
        demo_timepicker.setRules("required");
        addItems.add(demo_timepicker);

        //安全级别
        SearchConditionItem demo_scope =  conditionFactory.createCondition(ConditionType.SCOPE,502327,new String[]{"demo_scope_seclevel","demo_scope_seclevelTo"});
        demo_scope.setColSpan(2);
        demo_scope.setFieldcol(12);
        demo_scope.setLabelcol(6);
        demo_scope.setEndValue("100");
        demo_scope.setIsQuickSearch(false);
        demo_scope.setLabel("安全级别");
        demo_scope.setStartValue("0");
        demo_scope.setPrecision(0);
        demo_scope.setMin("[0,10]");
        demo_scope.setRules("scopeRequired");
        addItems.add(demo_scope);

        //浏览按钮
        SearchConditionItem demo_browser = conditionFactory.createCondition(ConditionType.TAGGROUP,502327,"demo_browser","17");
        demo_browser.setValue("demo_browser");
        demo_browser.setColSpan(2);
        demo_browser.setFieldcol(12);
        demo_browser.setLabelcol(6);
        demo_browser.setIsQuickSearch(false);
        demo_browser.setLabel("浏览按钮");
        demo_browser.setRules("required|string");
        addItems.add(demo_browser);

        //人力资源
        SearchConditionItem demo_taggroup = conditionFactory.createCondition(ConditionType.BROWSER,502327,"demo_taggroup","17");
        demo_taggroup.setValue("demo_taggroup");
        demo_taggroup.setColSpan(2);
        demo_taggroup.setFieldcol(12);
        demo_taggroup.setLabelcol(6);
        demo_taggroup.setIsQuickSearch(false);
        demo_taggroup.setLabel("标签组");
        demo_taggroup.setRules("required|string");
        addItems.add(demo_taggroup);


        //check框
        SearchConditionItem demo_select = conditionFactory.createCondition(ConditionType.SELECT,502327,"demo_select");
        List<SearchConditionOption> selectOptions = new ArrayList <>();  //设置选项值
        selectOptions.add(new SearchConditionOption("0","",true));
        selectOptions.add(new SearchConditionOption("1","男"));
        selectOptions.add(new SearchConditionOption("2","女"));
        demo_select.setOptions(selectOptions);
        demo_select.setColSpan(2);
        demo_select.setFieldcol(12);
        demo_select.setLabelcol(6);
        demo_select.setIsQuickSearch(false);
        demo_select.setLabel("check框");
        demo_select.setRules("required");
        addItems.add(demo_select);


        //switch框
        SearchConditionItem demo_switch = conditionFactory.createCondition(ConditionType.SWITCH,502327, "demo_switch");
        demo_switch.setColSpan(2);
        demo_switch.setFieldcol(12);
        demo_switch.setLabelcol(6);
        demo_switch.setIsQuickSearch(false);
        demo_switch.setLabel("switch框");
        demo_switch.setRules("required");
        addItems.add(demo_switch);

        //时间段选择
        SearchConditionItem demo_period = conditionFactory.createCondition(ConditionType.PERIOD,502327, new String[]{"demo_period_start","demo_period_end"});
        demo_period.setColSpan(2);
        demo_period.setFieldcol(12);
        demo_period.setLabelcol(6);
        demo_period.setIsQuickSearch(false);
        demo_period.setLabel("时间段选择");
        demo_period.setRules("required");
        addItems.add(demo_period);

        //附件上传
        SearchConditionItem demo_upload = conditionFactory.createCondition(ConditionType.UPLOAD,502327, "demo_upload");
        demo_upload.setColSpan(2);
        demo_upload.setFieldcol(12);
        demo_upload.setLabelcol(6);
        demo_upload.setIsQuickSearch(false);
        demo_upload.setLabel("附件上传");
        demo_upload.setRules("required");
        demo_upload.setUploadUrl("/api/doc/upload/uploadFile");
        demo_upload.setCategory("string");
        addItems.add(demo_upload);


        //颜色选择器
        SearchConditionItem demo_colorpicker = conditionFactory.createCondition(ConditionType.COLORPICKER,502327, "demo_colorpicker",true);
        demo_colorpicker.setColSpan(2);
        demo_colorpicker.setFieldcol(12);
        demo_colorpicker.setLabelcol(6);
        demo_colorpicker.setViewAttr(2);
        demo_colorpicker.setLabel("颜色选择");
        addItems.add(demo_colorpicker);

        //描述
        SearchConditionItem demo_description = conditionFactory.createCondition(ConditionType.DESCRIPTION,502327, "demo_description");
        demo_description.setColSpan(2);
        demo_description.setFieldcol(12);
        demo_description.setLabelcol(6);
        demo_description.setViewAttr(2);
        demo_description.setValue("这是单纯的描述文本");
        demo_description.setLabel("描述");
        addItems.add(demo_description);

        //富文本框
        SearchConditionItem demo_richtext = conditionFactory.createCondition(ConditionType.RICHTEXT,502327, "demo_richtext");
        demo_richtext.setColSpan(2);
        demo_richtext.setFieldcol(12);
        demo_richtext.setLabelcol(6);
        demo_richtext.setViewAttr(2);
        demo_richtext.setLabel("富文本");
        addItems.add(demo_richtext);


        addGroups.add(new SearchConditionGroup("demo表单",true,addItems));
        apidatas.put("items", addGroups );

        return apidatas;
    }


}
