package com.pcdemo.cmd.reportdemo;

import com.api.browser.bean.SearchConditionItem;
import com.api.browser.bean.SearchConditionOption;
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
 * @Date        :2019/3/29  14:51
 * @Version 1.0 :
 * @Description :WeaRadioGroup  和 WeaEchart 的使用
 **/
public class GetRadioAndEchartDemoCmd extends AbstractCommonCommand<Map<String,Object>> {

    public GetRadioAndEchartDemoCmd(User user, Map<String,Object> params) {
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

        List<SearchConditionItem> weaRadioGroup = new ArrayList<SearchConditionItem>();

        /**
         * 联动类型
         */
        SearchConditionItem demo_linkage = new SearchConditionItem();
        demo_linkage.setLabel("联动类型"); //label 标签的文本
        //设置选项值
        List<SearchConditionOption> selectlinkage_options = new ArrayList<>();  //设置联动
        selectlinkage_options.add(new SearchConditionOption("0","全部"));
        selectlinkage_options.add(new SearchConditionOption("1","今天",true));
        selectlinkage_options.add(new SearchConditionOption("2","本周"));
        selectlinkage_options.add(new SearchConditionOption("3","本年"));
        selectlinkage_options.add(new SearchConditionOption("4","上个月"));
        selectlinkage_options.add(new SearchConditionOption("5","上一年"));
        selectlinkage_options.add(new SearchConditionOption("6","指定日期范围"));
        demo_linkage.setOptions(selectlinkage_options);

        demo_linkage.setDomkey(new String[]{"dateFrom"}); //选择项的key
        //设置被联动出来的值
        SearchConditionItem demo_selectlinkage_0 = new SearchConditionItem(ConditionType.INPUT,"",new String[]{"INPUT"});
        SearchConditionItem demo_selectlinkage_1 = new SearchConditionItem(ConditionType.DATEPICKER,"",new String[]{"DATEPICKER"});
        SearchConditionItem demo_selectlinkage_2 = new SearchConditionItem(ConditionType.CHECKBOX,"",new String[]{"CHECKBOX"});
        SearchConditionItem demo_selectlinkage_3 = new SearchConditionItem(ConditionType.SCOPE,"",new String[]{"CHECKBOX1","CHECKBOX2"});
        SearchConditionItem demo_selectlinkage_4 = new SearchConditionItem(ConditionType.RANGEPICKER,"",new String[]{"start","start"});
        Map<String,SearchConditionItem> map1 = new HashMap<>();
        map1.put("1",demo_selectlinkage_0);
        map1.put("3",demo_selectlinkage_1);
        map1.put("2",demo_selectlinkage_2);
        map1.put("8",demo_selectlinkage_3);
        map1.put("6",demo_selectlinkage_4);
        demo_linkage.setSelectLinkageDatas(map1);   //设置联动组件配置
        demo_linkage.setLabelcol(6);                //label 标签布局，　
        demo_linkage.setFieldcol(18);               //右侧内容布局
        weaRadioGroup.add(demo_linkage);

        /**
         * 不联动类型
         */
        SearchConditionItem demo_nolinkage = new SearchConditionItem();
        demo_nolinkage.setLabel("不联动类型");
        //设置选项值
        List<SearchConditionOption> nolinkage_options = new ArrayList<>();
        nolinkage_options.add(new SearchConditionOption("0","全部",true));
        nolinkage_options.add(new SearchConditionOption("1","外勤签到"));
        nolinkage_options.add(new SearchConditionOption("2","考勤签到/签退"));
        demo_nolinkage.setOptions(nolinkage_options);
        demo_nolinkage.setDomkey(new String[]{"checking"});//选择项的key
        demo_nolinkage.setLabelcol(6);                //label 标签布局，　
        demo_nolinkage.setFieldcol(18);               //右侧内容布局
        weaRadioGroup.add(demo_nolinkage);

        /**
         * 只读类型
         */
        SearchConditionItem demo_readOnly = new SearchConditionItem();
        demo_nolinkage.setLabel("只读类型");
        //设置选项值
        List<SearchConditionOption> readOnly_options = new ArrayList<>();
        readOnly_options.add(new SearchConditionOption("0","全部"));
        readOnly_options.add(new SearchConditionOption("1","外勤签到"));
        readOnly_options.add(new SearchConditionOption("2","考勤签到/签退"));
        demo_readOnly.setOptions(readOnly_options);
        demo_readOnly.setLabelcol(6);                //label 标签布局，　
        demo_readOnly.setFieldcol(18);               //右侧内容布局
        demo_readOnly.setViewAttr(1);
        weaRadioGroup.add(demo_readOnly);

        /**
         * 自定义组件
         */
        SearchConditionItem demo_custom = new SearchConditionItem();
        demo_custom.setLabel("自定义组件");
        demo_custom.setCustomType("<div>自定义组件<Button>自定义</Button></div>");
        demo_custom.setLabelcol(6);                //label 标签布局，　
        demo_custom.setFieldcol(18);               //右侧内容布局
        weaRadioGroup.add(demo_custom);


        /**
         * WeaEchart图表
         */

        //可调整柱状
        Map<String,Object> adjustColumnar = new HashMap<>();
        String []adjust_categories = new String[]{"衬衫", "羊毛衫", "雪纺衫", "裤子", "高跟鞋", "袜子"};  //x 轴
        double []adjust_series = new double[]{0.5, 2, 0.43, 3.4, 4, 0};                                 //series
        adjustColumnar.put("categories",adjust_categories);
        adjustColumnar.put("series",adjust_series);

        apidatas.put("option",getSalesChart());
        apidatas.put("adjustColumnar",adjustColumnar);
        apidatas.put("weaRadioGroup",weaRadioGroup);

        return apidatas;
    }


    /**
     * 这里无非就是对照前端的拼凑数据，二开人员可以对照数据设计相关对象。
     * @return
     */
    private Map<String,Object> getSalesChart(){

        Map<String,Object> data = new HashMap<>();


        Map<String,Object> title = new HashMap<>();
        title.put("text","销量柱状图");
        data.put("title",title);

        data.put("tooltip",new Object());

        Map<String,Object> legend = new HashMap<>();
        legend.put("data","销量");
        data.put("legend",legend);

        Map<String,Object> xAxis = new HashMap<>();
        xAxis.put("data",new String[]{"衬衫","羊毛衫","雪纺衫","裤子","高跟鞋","袜子"});
        data.put("xAxis",xAxis);

        Map<String,Object> seriesData = new HashMap<>();
        seriesData.put("name","销量");
        seriesData.put("type","bar");
        seriesData.put("data",new int[]{5, 20, 36, 10, 10, 20});
        data.put("yAxis",new Object());
        data.put("series",new Object[]{seriesData});


        return data;
    }
}

