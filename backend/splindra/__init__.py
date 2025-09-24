default_app_config = "splindra.apps.SplindraConfig"

# Enable PyMySQL as MySQLdb if available (for MySQL support without mysqlclient)
try:
    import pymysql  # type: ignore

    pymysql.install_as_MySQLdb()
except Exception:
    # Safe to ignore if PyMySQL isn't installed or already configured
    pass



