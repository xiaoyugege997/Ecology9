package com.pcdemo.cmd.weatable;

import com.api.browser.bean.SearchConditionGroup;
import com.api.browser.bean.SearchConditionItem;
import com.api.browser.bean.SearchConditionOption;
import com.api.browser.util.ConditionFactory;
import com.api.browser.util.ConditionType;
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
 * @Date        :2019/3/29  17:23
 * @Version 1.0 :
 * @Description :获取高级搜索条件
 * 高级搜索其实是和form表单一样的获取方式，这里就示范几个简单的，复杂操作可查看form表单操作
 *
 **/
public class GetConditionDemoCmd extends AbstractCommonCommand<Map<String,Object>> {

    public GetConditionDemoCmd(User user, Map<String,Object> params) {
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

        //条件组
        List<SearchConditionGroup> addGroups = new ArrayList<SearchConditionGroup>();

        List<SearchConditionItem> conditionItems = new ArrayList<SearchConditionItem>();

        //文本输入框
        SearchConditionItem demo_input = conditionFactory.createCondition(ConditionType.INPUT,502327, "input");
        demo_input.setColSpan(2);//定义一行显示条件数，默认值为2,当值为1时标识该条件单独占一行
        demo_input.setFieldcol(12);	//条件输入框所占宽度，默认值18
        demo_input.setViewAttr(3);  //	 编辑权限  1：只读，2：可编辑， 3：必填   默认2
        demo_input.setLabel("文本输入框"); //设置文本值  这个将覆盖多语言标签的值
        conditionItems.add(demo_input);

        //下拉选择框类
        SearchConditionItem demo_select = conditionFactory.createCondition(ConditionType.SELECT,502327,"SELECT");
        List<SearchConditionOption> selectOptions = new ArrayList <>();  //设置选项值
        selectOptions.add(new SearchConditionOption("0","",true));
        selectOptions.add(new SearchConditionOption("1","男"));
        selectOptions.add(new SearchConditionOption("2","女"));
        demo_select.setOptions(selectOptions);
        demo_select.setColSpan(2);
        demo_select.setFieldcol(12);
        demo_select.setLabelcol(6);
        demo_select.setIsQuickSearch(false);
        demo_select.setLabel("下拉选择框");
        conditionItems.add(demo_select);

        //日期区间
        SearchConditionItem demo_rangepicker = conditionFactory.createCondition(ConditionType.TIMEPICKER,502327,new String[]{"resourcename1","resourcename2"});
        demo_rangepicker.setColSpan(2);
        demo_rangepicker.setFieldcol(12);
        demo_rangepicker.setLabelcol(6);
        demo_rangepicker.setViewAttr(3);
        demo_rangepicker.setLabel("日期区间");
        demo_rangepicker.setRules("required");
        conditionItems.add(demo_rangepicker);

        addGroups.add(new SearchConditionGroup("高级搜索条件",true,conditionItems));

        apidatas.put("condition",addGroups);

        return apidatas;
    }
}
