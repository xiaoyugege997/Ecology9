import React from 'react';
import { inject, observer } from 'mobx-react';
import { toJS } from 'mobx';

import { Button, Spin } from 'antd';
import { WeaSwitch, WeaLogView } from 'comsMobx';
import { WeaTop, WeaSearchGroup, WeaRightMenu, WeaFormItem, WeaLocaleProvider, WeaNewScroll } from 'ecCom';

import { renderLoading, renderNoright } from '../util'; // 从util文件引入公共的方法

const getLabel = WeaLocaleProvider.getLabel;
const WeaLogViewComp = WeaLogView.Component;

@inject('baseFormStore')
@observer
export default class BaseForm extends React.Component {
  componentDidMount() {
    const { baseFormStore } = this.props;
    console.log('baseFormStore', baseFormStore)
    baseFormStore.doInit();
  }

  componentWillReceiveProps(nextProps) {
    const { baseFormStore } = this.props;
    if (this.props.location.key !== nextProps.location.key) {
      baseFormStore.doInit();
    }
  }

  // 渲染右键菜单和顶部下拉菜单
  getRightMenu() {
    const { baseFormStore: { setLogVisible, saveForm } } = this.props;
    let btnArr = [
      {
        key: 'BTN_SAVE',
        icon: <i className='icon-coms-Preservation'/>,
        content : `${getLabel(86,'保存')}`,
        onClick : () => saveForm()
      },
      {
        key: 'log',
        content: getLabel(83, '日志'),
        icon: <i className='icon-coms-Print-log' />,
        onClick: () => setLogVisible(true),
      },]
    return btnArr;
  }

  // 渲染form: 一般对form的渲染都统一使用该方法
  getSearchs = () => {
    const { baseFormStore } = this.props;
    const { form, formDatas } = baseFormStore;
    const { isFormInit } = form;
    const datas = toJS(formDatas);
    const formParams = form.getFormParams();
    let group = [];
    isFormInit && datas && datas.map(c =>{
      let items = [];
      c.items.map(fields => {
        items.push({
          com:(
            <WeaFormItem
              label={`${fields.label}`}
              labelCol={{span: `${fields.labelcol}`}}
              wrapperCol={{span: `${fields.fieldcol}`}}
              error={form.getError(fields)} // 错误提示: 处理表单中有必填项,保存的校验
              tipPosition="bottom" // 错误提示的显示位置: top/bottom
            >
              <WeaSwitch
                fieldConfig={fields}
                form={form}
                formParams={formParams}
              />
            </WeaFormItem>),
          colSpan:1,
        })
      });
      group.push(
        <WeaSearchGroup
          col={1}
          needTigger={false}
          // title={c.title}
          showGroup={c.defaultshow}
          items={items}
        />)
    });
    return group;
  }
  
  render() {
    /*  页面渲染说明：
      1、判断是都loading状态： 是显示loading页面
      2、判断是否无权限： 是显示无权限页面
      3、以上两者都不是的情况下，渲染form页面: 
        3-1: WeaRightMenu 右键菜单
        3-2: WeaTop: 顶部: 包括下拉菜单
        3-3: WeaNewScroll 顶部以下超长滚动处理
        3-4: 通过getSearchs方法渲染form
    */
    const { baseFormStore: { loading, hasRight, logVisible, logStore, saveLoading, setLogVisible, saveForm } } = this.props; // 从后台取数据 和 方法
    if (loading) { // 页面加载中效果处理
      return renderLoading(loading);
    }
    if (!hasRight && !loading) { // 无权限处理
      return renderNoright();
    }
    const btns = [ // 顶部按钮
      <Button
        type='primary'
        loading={saveLoading}
        onClick={() => saveForm()}
      >
        {getLabel(86,'保存')}
      </Button>
    ];
    const collectParams = { // 收藏功能配置
      favname: 'Form表单',
      favouritetype: 1,
      objid: 0,
      link: 'wui/index.html#/ns_demo002/baseForm',
      importantlevel: 1,
    };
    return (
      <WeaRightMenu
        datas={this.getRightMenu()} // 右键菜单
        collectParams={collectParams} // 收藏功能: 配置之后显示 收藏、帮助、显示页面地址 这3个功能
      >
        <WeaTop
          title="Form表单" // title
          icon={<i className='icon-coms-meeting' />} // 左侧图标
          iconBgcolor='#F14A2D' // 左侧图标背景色
          buttons={btns} // 顶部按钮: 这里是保存按钮，不需要可以不显示
          buttonSpace={10} // 按钮之间的间隔
          showDropIcon={true} // 是否显示右侧下拉按钮
          dropMenuDatas={this.getRightMenu()} // 下拉菜单（和页面的右键菜单相同）
          dropMenuProps={{ collectParams }} // 收藏功能: 配置之后显示 收藏、帮助、显示页面地址 这3个功能
        >
          <WeaNewScroll height='100%'>
            {this.getSearchs()}
          </WeaNewScroll>
          <WeaLogViewComp
            visible={logVisible} // 日志弹框的显示隐藏
            onCancel={setLogVisible(false)} // 关闭日志弹框时的操作：设置logVisible属性为false
            logStore={logStore} // 日志的store
            logType="1" // 模块编码: 该参数要具体更具模块来给
            logSmallType="1" // 细分模块编码: 该参数要具体根据模块来给
          />
        </WeaTop>
      </WeaRightMenu>
    )
  }
}