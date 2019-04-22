---
title: demo002
order: 0
demos:
  - path: /spa/nonstandard/demo002/index.html#/main/ns_demo002/baseForm
    title: 基础表单
    order: 0
  - path: /spa/nonstandard/demo002/index.html#/main/ns_demo002/baseColForm
    title: 基础表单-两列布局
    order: 1
  - path: /spa/nonstandard/demo002/index.html#/main/ns_demo002/baseTable
    title: 基础列表
    order: 2
  - path: /spa/nonstandard/demo002/index.html#/main/ns_demo002/baseTabTable
    title: 基础列表-带Tab页
    order: 3
  - path: /spa/nonstandard/demo002/index.html#/main/ns_demo002/baseOrgTable
    title: 基础列表-带左侧树
    order: 4
  - path: /spa/nonstandard/demo002/index.html#/main/ns_demo002/editTable
    title: 可编辑列表
    order: 5
  - path: /spa/nonstandard/demo002/index.html#/main/ns_demo002/chart
    title: 报表型图表
    order: 6
  - path: /spa/nonstandard/demo002/index.html#/main/ns_demo002/report
    title: 报表型列表
    order: 7
---

## 基础表单

```
1、使用情况：弹框新建编辑某个列表的数据、应用设置（基本列出了表单用到的所有字段类型）

2、引用组件：
  WeaRightMenu
  WeaTop
  WeaNewScroll
  WeaSearchGroup
  WeaFormItem
  WeaSwitch

3、说明：
  [当前案例代码](https://gitee.com/weaver_cs/ecology-9-demo/tree/master/src4js/pc4ns/demo002)
  apis: 引用的后端接口
  components: 组件
  stores: 数据存储
  style: 样式目录，公共样式放在了index.less文件。使用的时候一般每个单独的模块有一个单独的less文件。注意命名规范
  util: 存放公共的方法

```

##基础表单-两列布局
```
1、使用情况：高级搜索（基本列出了表单用到的所有字段类型)

2、引用组件：
  WeaRightMenu
  WeaTop
  WeaNewScroll
  WeaSearchGroup
  WeaFormItem
  WeaSwitch

3、说明：
  [当前案例代码](https://gitee.com/weaver_cs/ecology-9-demo/tree/master/src4js/pc4ns/demo002)
  apis: 引用的后端接口
  components: 组件
  stores: 数据存储
  style: 样式目录，公共样式放在了index.less文件。使用的时候一般每个单独的模块有一个单独的less文件。注意命名规范
  util: 存放公共的方法

```

## 基础列表

```
1、使用情况：基本的展示型带高级搜索/只显示基础搜索列表

2、引用组件：
  WeaRightMenu
  WeaTop
  WeaTab
  WeaTableNew
  WeaForm
  WeaSearchGroup
  WeaFormItem
  WeaSwitch

3、说明：
  [当前案例代码](https://gitee.com/weaver_cs/ecology-9-demo/tree/master/src4js/pc4ns/demo002)
  apis: 引用的后端接口
  components: 组件
  stores: 数据存储
  style: 样式目录，公共样式放在了index.less文件。使用的时候一般每个单独的模块有一个单独的less文件。注意命名规范
  util: 存放公共的方法
```

## 基础列表-带Tab页

```
1、使用情况：展示型列表，如 [会议任务](https://www.e-cology.com.cn/wui/index.html#/main/meeting/decision)

2、引用组件：
  WeaRightMenu
  WeaTop
  WeaTab
  WeaTableNew
  WeaForm
  WeaSearchGroup
  WeaFormItem
  WeaSwitch

3、说明：
  [当前案例代码](https://gitee.com/weaver_cs/ecology-9-demo/tree/master/src4js/pc4ns/demo002)
  apis: 引用的后端接口
  components: 组件
  stores: 数据存储
  style: 样式目录，公共样式放在了index.less文件。使用的时候一般每个单独的模块有一个单独的less文件。注意命名规范
  util: 存放公共的方法
```

## 基础列表-带左侧树

```
1、使用情况：展示型列表，如 [流程代办](https://www.e-cology.com.cn/wui/index.html#/main/workflow/listDoing) - 结合高级搜索、Tab页、左侧树

2、引用组件：
  WeaRightMenu
  WeaTop
  WeaLeftRightLayout
  WeaLeftTree
  WeaTab
  WeaTableNew
  WeaForm
  WeaSearchGroup
  WeaFormItem
  WeaSwitch

3、说明：
  [当前案例代码](https://gitee.com/weaver_cs/ecology-9-demo/tree/master/src4js/pc4ns/demo002)
  apis: 引用的后端接口
  components: 组件
  stores: 数据存储
  style: 样式目录，公共样式放在了index.less文件。使用的时候一般每个单独的模块有一个单独的less文件。注意命名规范
  util: 存放公共的方法
```

## 可编辑列表

```
1、使用情况：新增、编辑、批量删除表单数据

2、引用组件：
  WeaRightMenu
  WeaTop
  WeaTab
  WeaTableNew
  WeaForm
  WeaDialog
  WeaSearchGroup
  WeaFormItem
  WeaSwitch

3、说明：
  [当前案例代码](https://gitee.com/weaver_cs/ecology-9-demo/tree/master/src4js/pc4ns/demo002)
  apis: 引用的后端接口
  components: 组件
  stores: 数据存储
  style: 样式目录，公共样式放在了index.less文件。使用的时候一般每个单独的模块有一个单独的less文件。注意命名规范
  util: 存放公共的方法

```

##报表型图表

```
1、使用情况：流程知识报表等,具体配置可以直接参考[ECharts官网文档](https://echarts.baidu.com/)

2、引用组件：
  WeaRightMenu
  WeaTop
  WeaNewScroll
  WeaRadioGroup
  WeaEChart

3、说明：
  [当前案例代码](https://gitee.com/weaver_cs/ecology-9-demo/tree/master/src4js/pc4ns/demo002)
  apis: 引用的后端接口
  components: 组件
  stores: 数据存储
  style: 样式目录，公共样式放在了index.less文件。使用的时候一般每个单独的模块有一个单独的less文件。注意命名规范
  util: 存放公共的方法

```

##报表型列表
