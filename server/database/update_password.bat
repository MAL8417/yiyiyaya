@echo off
chcp 65001
mysql -u root -phangar123. kids_shop < database\update_admin_password.sql
echo.
echo 密码已更新为 bcryptjs 格式！
echo.
echo 现在可以使用以下账号登录：
echo 用户名: admin
echo 密码: admin123
echo.
pause
