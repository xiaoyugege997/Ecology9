# 泛微 e-cology 9.0 二次开发模板

## 本地快速使用说明

### 1、后端开发环境配置（推荐idea）
#### （1）指定前端源码目录，右键src -> mark directory as -> sources root
#### （2）修改环境配置，file -> project structure -> project 安装和指定jdk1.8
#### （3）引入e9依赖的lib，file -> project structure -> sdks 添加此项目的目录/web-inf/lib这里面已经呆了e9的一些主要依赖包，如果不够可自行补充
#### （3）配置编译后目录：file -> project structure -> modules -> paths -> use module compile output path，然后保存
```
[你放git项目的路径]/ecology-9-demo/ecology/classbean
```
#### （4）进行编译build->build project，之后就可以看到/ecology/classbean生成

### 2、指定要编译的项目以及源码
此步骤作用是配置前端源码路径和编译路径，修改webpack-config.js文件添加自定义配置：
```
config = {
  entry: '../src4js/pc4ns/demo01/index.js',
  entry4single: '../src4js/pc4ns/demo01/single.js',
  entry4debug: '../src4js/pc4ns/demo01/debug.js',
  buildPath: '../ecology/spa/nonstandard/demo01',
  servedPath: '/ecology/spa/nonstandard/demo01/',
  cssName: 'index.css',
  jsName: 'index.js',
  jsSingleName: 'index4single.js',
  htmlName: 'index.html',
  htmlTemplate: 'index.html',
  library: 'weansDemo01',
  libraryTarget: 'umd'
};

```
也可以添加内置配置，具体详细配置在weapath4e9.js看：
```
config = paths[argv.pubModule || 'ns_demo01'];
```
并确保导出的模块是这个文件：
```
module.exports = config;
```

### 3、进行包下载以及编译
第1步指定好位置之后，可以进行编译，需要在操作系统控制台执行命令：

进入目录
```
cd src4js-pctool-v1
```
安装命令
```
yarn install
```
编译命令
```
yarn build
```

以步骤1的配置为例，编译后到此项目的ecology/spa路径下就生成了所有文件，把ecology文件复制到具体ecology运行环境中

### 4、 查看运行结果

## 开发文档在线地址

http://203.110.166.60:8087/spa/coms/index.html#/demo/doc/index