---
title: demo001
order: 0
demos:
  - path: /spa/nonstandard/demo001/index.html#/main/ns_demo001/baseForm
    title: 基础表单
    order: 0
  - path: /spa/nonstandard/demo001/index.html#/main/ns_demo001/baseTable
    title: 基础列表
    order: 1
  - path: /spa/nonstandard/demo001/index.html#/main/ns_demo001/editTable
    title: 可编辑列表
    order: 2
---

## 基础表单

```
1、使用情况：弹框新建编辑某个列表的数据、高级搜索、应用设置
   基本涵盖了系统需要的字段类型，数据参考[Form配置数据](https://gitee.com/weaver_cs/ecology-9-demo/blob/master/src4js/pc4ns/demo001/components/data/baseForm.js)

2、引用组件：
  WeaRightMenu
  WeaTop
  WeaNewScroll
  WeaSearchGroup
  WeaFormItem
  WeaSwitch

3、说明：
  [当前案例代码](https://gitee.com/weaver_cs/ecology-9-demo/tree/master/src4js/pc4ns/demo001)
  components: 组件
  components-data: 存放前端自定义的数据
  stores: 数据存储。这里没有结合后台数据库，就没使用
  style: 样式目录，公共样式放在了index.less文件。使用的时候一般每个单独的模块有一个单独的less文件。注意命名规范
  util: 存放公共的方法（getSearchs-form表单数据的渲染方法）

4、前后端结合案例：
  和后台结合处理情况可以直接参考 [基础表单](http://203.110.166.60:8087/spa/nonstandard/demo001/index.html#/ns_demo002/baseForm)

```

## 基础列表

```
1、使用情况：基本的展示型带高级搜索/只显示基础搜索列表

2、引用组件：
  WeaRightMenu
  WeaTop
  WeaTab
  WeaTable
  WeaForm
  WeaSearchGroup
  WeaFormItem
  WeaSwitch

3、说明：
  [当前案例代码](https://gitee.com/weaver_cs/ecology-9-demo/tree/master/src4js/pc4ns/demo001)
  components: 组件
  components-data: 存放前端自定义的数据
  stores: 数据存储。这里没有结合后台数据库，就没使用
  style: 样式目录，公共样式放在了index.less文件。使用的时候一般每个单独的模块有一个单独的less文件。注意命名规范
  util: 存放公共的方法（getSearchs-form表单数据的渲染方法）

4、前后端结合案例：
  和后台结合处理情况可以直接参考 [基础列表](http://203.110.166.60:8087/spa/nonstandard/demo001/index.html#/ns_demo002/editForm)

```

## 可编辑列表

```
1、使用情况：新增、编辑、批量删除表单数据

2、引用组件：
  WeaRightMenu
  WeaTop
  WeaTab
  WeaTable
  WeaForm
  WeaDialog
  WeaSearchGroup
  WeaFormItem
  WeaSwitch

3、说明：
  [当前案例代码](https://gitee.com/weaver_cs/ecology-9-demo/tree/master/src4js/pc4ns/demo001)
  components: 组件
  components-data: 存放前端自定义的数据
  stores: 数据存储。这里没有结合后台数据库，就没使用
  style: 样式目录，公共样式放在了index.less文件。使用的时候一般每个单独的模块有一个单独的less文件。注意命名规范
  util: 存放公共的方法（getSearchs-form表单数据的渲染方法）

4、前后端结合案例：
  这里是完全前端渲染过滤数据，所以内部getSearchs方法做了一些处理，实际使用的时候都是通过走接口过滤列表数据。
  和后台结合处理情况可以直接参考 [可编辑列表](http://203.110.166.60:8087/spa/nonstandard/demo001/index.html#/ns_demo002/editForm)

```