import React from 'react';
import Route from 'react-router/lib/Route';
import { WeaLocaleProvider } from 'ecCom'

import BaseForm from './components/BaseForm';
import BaseColForm from './components/BaseColForm';
import BaseTable from './components/BaseTable';
import BaseTabTable from './components/BaseTabTable';
import BaseOrgTable from './components/BaseOrgTable';
import EditTable from './components/EditTable';
import Chart from './components/Chart';
import Report from './components/Report';

import stores from './stores';
import './style/index';

// 读取系统多语言配置
let getLocaleLabel = WeaLocaleProvider.getLocaleLabel.bind(this, 'ns_demo002');

// 不需要读取系统多语言
getLocaleLabel = function(nextState, replace, callback) { callback();};

const Home = props => props.children;

const Routes = (
  <Route key='ns_demo002' path='ns_demo002' onEnter={getLocaleLabel} component={Home}>
    <Route key='baseForm' path='baseForm' component={BaseForm} />
    <Route key='baseColForm' path='baseColForm' component={BaseColForm} />
    <Route key='baseTable' path='baseTable' component={BaseTable} />
    <Route key='baseTabTable' path='baseTabTable' component={BaseTabTable} />
    <Route key='baseOrgTable' path='baseOrgTable' component={BaseOrgTable} />
    <Route key='editTable' path='editTable' component={EditTable} />
    <Route key='chart' path='chart' component={Chart} />
    <Route key='report' path='report' component={Report} />
  </Route>
);

module.exports = {
  Route: Routes,
  store: stores,
};
