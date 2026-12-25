jekyll-paginate

# 编译
bundle exec jekyll build

# 这样会跳过 minifier 等插件，先验证模板语法是否正确
bundle exec jekyll build --config _config.yml,_build-only.yml

# 安装创建
gem install jekyll-minifier
gem install jekyll-paginate




# 安装依赖
## 方案1
```
bundle install  # Gemfile定义
bundle exec jekyll build
```
## 方案2
直接全局装 gem 编译
```
gem install jekyll-minifier # 
cd H:/Work/Projects/html/APPS/doc
jekyll build
```
