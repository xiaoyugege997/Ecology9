export default {// 一下的配置均可参考antd的table配置
    // table: 默认显示的数据
    dataSource: [
      {
        key: '1', // 数据唯一标识
        title: '主题1', // 行title值
        nameId: '8729', // name对应浏览按钮的id
        name: '李妍-yhx', // 行name
        time: '2019-03-29', // 行time
        order: 1, // 行order
        statusId: '1', // status 对应的下拉框的selectKey
        status: '已读', // 行status
        flowId: '558067', // flow 对应浏览按钮的id
        flow: '即时提醒数据1', // 行 flow
      }, 
      {
        key: '2',
        title: '主题2',
        nameId: '8729',
        name: '李妍-yhx',
        time: '2019-01-10',
        order: 2,
        statusId: '0',
        status: '未读',
        flowId: '558067',
        flow: '即时提醒数据1',
      },
      {
        key: '3',
        title: '主题3',
        nameId: '8729',
        name: '李妍-yhx',
        time: '2019-02-29',
        order: 3,
        statusId: '1',
        status: '已读',
        flowId: '558067',
        flow: '即时提醒数据1',
      },
      {
        key: '4',
        title: '主题4',
        nameId: '8729',
        name: '李妍-yhx',
        time: '2015-02-29',
        order: 4,
        statusId: '1',
        status: '已读',
        flowId: '558067',
        flow: '即时提醒数据1',
      },
      {
        key: '5',
        title: '主题5',
        nameId: '8729',
        name: '李妍-yhx',
        time: '2017-10-01',
        order: 5,
        statusId: '1',
        status: '已读',
        flowId: '558067',
        flow: '即时提醒数据1',
      },
    ],
  
    // table: 每一列显示的配置
    columns: [
      {
        title: '自定义标题', // 列头显示文字 也可以使用dom结构 如： <div>自定义标题</div>
        dataIndex: 'title', // 列数据在数据项中对应的 key, 和dataSource相对应
        key: 'title', // 唯一表示
        width: "20%", // 列宽
        render: (title) => <a style={{ color: '#2db7f5' }}>{title}</a>, // 自定义列渲染
      }, 
      {
        title: '创建人',
        dataIndex: 'name',
        key: 'name',
        width: "20%",
      }, 
      {
        title: '创建日期',
        dataIndex: 'time',
        key: 'time',
        width: "20%",
      }, 
      {
        title: '顺序',
        dataIndex: 'order',
        key: 'order',
        width: "20%",
      },
      {
        title: '状态',
        dataIndex: 'status',
        key: 'status',
        width: "20%",
      },
      {
        title: '相关流程',
        dataIndex: 'flow',
        key: 'flow',
        width: "20%",
      }, 
    ],
  
    // form: 高级搜索内部数据
    condition: [
      {
        // title: "基本条件",
        items: [
          {
            label: "自定义标题",
            labelcol: 8,
            fieldcol: 16,
            conditionType: "INPUT",
            domkey: ["title"],
            isQuickSearch: true,
            value: "",
          },
          {
            label: "创建人",
            labelcol: 8,
            fieldcol: 16,
            conditionType: "BROWSER",
            domkey: ["name"],
            isQuickSearch: false,
            browserConditionParam: {
              completeParams: {},
              conditionDataParams: {},
              dataParams: {},
              destDataParams: {},
              hasAddBtn: false,
              hasAdvanceSerach: true,
              idSeparator: ",",
              isAutoComplete: 1,
              isDetail: 0,
              isMultCheckbox: false,
              isSingle: true,
              linkUrl: "/hrm/resource/HrmResource.jsp?id=",
              pageSize: 10,
              quickSearchName: "",
              replaceDatas: [],
              title: "创建人",
              type: "1",
            },
          },
          {
            label: "创建日期",
            labelcol: 8,
            fieldcol: 16,
            conditionType: "DATE",
            domkey: ["time"],
            options: [
              { key: "0", showname: "全部" },
              { key: "1", showname: "今天" },
              { key: "2", showname: "本周" },
              { key: "3", showname: "本月" },
              { key: "4", showname: "本季" },
              { key: "5", showname: "本年" },
              { key: "6", showname: "指定日期范围" }
            ],
          },
          {
            label: "顺序",
            labelcol: 8,
            fieldcol: 16,
            conditionType: "INPUTNUMBER",
            domkey: ["order"],
            isQuickSearch: false,
          },
          {
            label: "状态",
            labelcol: 8,
            fieldcol: 16,
            conditionType: "SELECT",
            domkey: ["status"],
            isQuickSearch: false,
            options: [
              {
                key: "0",
                selected: true,
                showname: ""
              },
              {
                key: "1",
                selected: false,
                showname: "已读"
              },
              {
                key: "2",
                selected: false,
                showname: "未读"
              }
            ],
          },
          {
            label: "相关流程",
            labelcol: 8,
            fieldcol: 16,
            conditionType: "BROWSER",
            domkey: ["flow"],
            isQuickSearch: false,
            browserConditionParam: {
              completeParams: {},
              conditionDataParams: {},
              dataParams: {},
              destDataParams: {},
              hasAddBtn: false,
              hasAdvanceSerach: true,
              idSeparator: ",",
              isAutoComplete: 1,
              isDetail: 0,
              isMultCheckbox: false,
              isSingle: true,
              linkUrl: "/workflow/request/ViewRequestForwardSPA.jsp?isrequest=1&authStr=&authSignatureStr=&fieldid=172&requestid=",
              pageSize: 10,
              quickSearchName: "",
              replaceDatas: [],
              title: "相关流程",
              type: "16",
            },
          },
        ],
        defaultshow: true,
      },
    ],
  
    // 新增编辑弹框form数据
    dialogCondition: [
      {
        // title: "基本条件", // 不需要渲染title就不配置
        items: [
          {
            label: "自定义标题",
            labelcol: 8,
            fieldcol: 16,
            conditionType: "INPUT",
            domkey: ["title"],
            isQuickSearch: true,
            value: "",
            viewAttr: 3,
            rules: "required",
          },
          {
            label: "创建人",
            labelcol: 8,
            fieldcol: 16,
            conditionType: "BROWSER",
            domkey: ["name"],
            isQuickSearch: false,
            browserConditionParam: {
              completeParams: {},
              conditionDataParams: {},
              dataParams: {},
              destDataParams: {},
              hasAddBtn: false,
              hasAdvanceSerach: true,
              idSeparator: ",",
              isAutoComplete: 1,
              isDetail: 0,
              isMultCheckbox: false,
              isSingle: true,
              linkUrl: "/hrm/resource/HrmResource.jsp?id=",
              pageSize: 10,
              quickSearchName: "",
              replaceDatas: [],
              title: "创建人",
              type: "1",
            },
          },
          {
            label: "顺序",
            labelcol: 8,
            fieldcol: 16,
            conditionType: "INPUTNUMBER",
            domkey: ["order"],
            isQuickSearch: false,
          },
          {
            label: "状态",
            labelcol: 8,
            fieldcol: 16,
            conditionType: "SELECT",
            domkey: ["status"],
            isQuickSearch: false,
            options: [
              {
                key: "",
                selected: true,
                showname: ""
              },
              {
                key: "0",
                selected: false,
                showname: "已读"
              },
              {
                key: "1",
                selected: false,
                showname: "未读"
              }
            ],
          },
          {
            label: "相关流程",
            labelcol: 8,
            fieldcol: 16,
            conditionType: "BROWSER",
            domkey: ["flow"],
            isQuickSearch: false,
            browserConditionParam: {
              completeParams: {},
              conditionDataParams: {},
              dataParams: {},
              destDataParams: {},
              hasAddBtn: false,
              hasAdvanceSerach: true,
              idSeparator: ",",
              isAutoComplete: 1,
              isDetail: 0,
              isMultCheckbox: false,
              isSingle: true,
              linkUrl: "/workflow/request/ViewRequestForwardSPA.jsp?isrequest=1&authStr=&authSignatureStr=&fieldid=172&requestid=",
              pageSize: 10,
              quickSearchName: "",
              replaceDatas: [],
              title: "相关流程",
              type: "16",
            },
          },
        ],
        defaultshow: true,
      },
    ],
  }