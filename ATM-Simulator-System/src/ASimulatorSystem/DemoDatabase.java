package ASimulatorSystem;

import java.lang.reflect.*;
import java.sql.*;
import java.util.*;

class DemoDatabase {
    private static final List<Map<String, String>> signup = new ArrayList<Map<String, String>>();
    private static final List<Map<String, String>> signup2 = new ArrayList<Map<String, String>>();
    private static final List<Map<String, String>> signup3 = new ArrayList<Map<String, String>>();
    private static final List<Map<String, String>> login = new ArrayList<Map<String, String>>();
    private static final List<Map<String, String>> bank = new ArrayList<Map<String, String>>();

    static {
        insertRow(login, new String[] {"formno", "cardno", "pin"}, new String[] {"1001", "5040936000004184", "1234"});
        insertRow(signup3, new String[] {"formno", "accounttype", "cardno", "pin", "facility"},
                new String[] {"1001", "Saving Account", "5040936000004184", "1234", "ATM Card Internet Banking"});
        insertRow(bank, new String[] {"pin", "date", "mode", "amount"},
                new String[] {"1234", new java.util.Date().toString(), "Deposit", "5000"});
        insertRow(bank, new String[] {"pin", "date", "mode", "amount"},
                new String[] {"1234", new java.util.Date().toString(), "Withdrawl", "1000"});
    }

    private DemoDatabase() {
    }

    static Statement createStatement() {
        InvocationHandler handler = new InvocationHandler() {
            public Object invoke(Object proxy, Method method, Object[] args) throws Throwable {
                String name = method.getName();
                if ("executeQuery".equals(name)) {
                    return query((String) args[0]);
                }
                if ("executeUpdate".equals(name)) {
                    return update((String) args[0]);
                }
                if ("close".equals(name)) {
                    return null;
                }
                return defaultValue(method.getReturnType());
            }
        };
        return (Statement) Proxy.newProxyInstance(DemoDatabase.class.getClassLoader(),
                new Class[] { Statement.class }, handler);
    }

    private static ResultSet query(String sql) {
        String lower = sql.toLowerCase(Locale.ENGLISH);
        List<Map<String, String>> source = lower.contains(" from login") ? login : bank;
        List<Map<String, String>> rows = new ArrayList<Map<String, String>>();
        for (Map<String, String> row : source) {
            if (matchesWhere(row, lower)) {
                rows.add(new LinkedHashMap<String, String>(row));
            }
        }
        return resultSet(rows);
    }

    private static int update(String sql) {
        String lower = sql.toLowerCase(Locale.ENGLISH);
        List<String> values = quotedValues(sql);
        if (lower.startsWith("insert into signup3")) {
            insertRow(signup3, new String[] {"formno", "accounttype", "cardno", "pin", "facility"}, values);
            return 1;
        }
        if (lower.startsWith("insert into signup2")) {
            insertRow(signup2, new String[] {"formno", "religion", "category", "income", "education", "occupation", "pan", "aadhar", "seniorcitizen", "existingaccount"}, values);
            return 1;
        }
        if (lower.startsWith("insert into signup")) {
            insertRow(signup, new String[] {"formno", "name", "fname", "dob", "gender", "email", "marital", "address", "city", "pincode", "state"}, values);
            return 1;
        }
        if (lower.startsWith("insert into login")) {
            insertRow(login, new String[] {"formno", "cardno", "pin"}, values);
            return 1;
        }
        if (lower.startsWith("insert into bank")) {
            insertRow(bank, new String[] {"pin", "date", "mode", "amount"}, values);
            return 1;
        }
        if (lower.startsWith("update")) {
            String newPin = valueAfter(sql, "set pin = '");
            String oldPin = valueAfter(sql, "where pin = '");
            return updatePin(lower, oldPin, newPin);
        }
        return 0;
    }

    private static int updatePin(String lower, String oldPin, String newPin) {
        List<Map<String, String>> rows;
        if (lower.startsWith("update bank")) {
            rows = bank;
        } else if (lower.startsWith("update login")) {
            rows = login;
        } else {
            rows = signup3;
        }
        int count = 0;
        for (Map<String, String> row : rows) {
            if (oldPin.equals(row.get("pin"))) {
                row.put("pin", newPin);
                count++;
            }
        }
        return count;
    }

    private static boolean matchesWhere(Map<String, String> row, String lower) {
        if (!lower.contains(" where ")) {
            return true;
        }
        if (lower.contains("cardno")) {
            return valueAfter(lower, "cardno = '").equals(row.get("cardno"))
                    && valueAfter(lower, "pin = '").equals(row.get("pin"));
        }
        if (lower.contains("pin")) {
            return valueAfter(lower, "pin = '").equals(row.get("pin"));
        }
        return true;
    }

    private static ResultSet resultSet(final List<Map<String, String>> rows) {
        InvocationHandler handler = new InvocationHandler() {
            int index = -1;

            public Object invoke(Object proxy, Method method, Object[] args) throws Throwable {
                String name = method.getName();
                if ("next".equals(name)) {
                    index++;
                    return index < rows.size();
                }
                if ("getString".equals(name)) {
                    return rows.get(index).get(String.valueOf(args[0]).toLowerCase(Locale.ENGLISH));
                }
                if ("close".equals(name)) {
                    return null;
                }
                return defaultValue(method.getReturnType());
            }
        };
        return (ResultSet) Proxy.newProxyInstance(DemoDatabase.class.getClassLoader(),
                new Class[] { ResultSet.class }, handler);
    }

    private static void insertRow(List<Map<String, String>> table, String[] columns, List<String> values) {
        insertRow(table, columns, values.toArray(new String[values.size()]));
    }

    private static void insertRow(List<Map<String, String>> table, String[] columns, String[] values) {
        Map<String, String> row = new LinkedHashMap<String, String>();
        for (int i = 0; i < columns.length; i++) {
            row.put(columns[i].toLowerCase(Locale.ENGLISH), i < values.length ? values[i] : "");
        }
        table.add(row);
    }

    private static List<String> quotedValues(String sql) {
        List<String> values = new ArrayList<String>();
        int start = -1;
        for (int i = 0; i < sql.length(); i++) {
            char c = sql.charAt(i);
            if (c == '\'' && start == -1) {
                start = i + 1;
            } else if (c == '\'' && start != -1) {
                values.add(sql.substring(start, i));
                start = -1;
            }
        }
        return values;
    }

    private static String valueAfter(String sql, String token) {
        String lower = sql.toLowerCase(Locale.ENGLISH);
        String lowerToken = token.toLowerCase(Locale.ENGLISH);
        int start = lower.indexOf(lowerToken);
        if (start == -1) {
            return "";
        }
        start += lowerToken.length();
        int end = sql.indexOf("'", start);
        return end == -1 ? "" : sql.substring(start, end);
    }

    private static Object defaultValue(Class<?> type) {
        if (type == Boolean.TYPE) {
            return false;
        }
        if (type == Integer.TYPE) {
            return 0;
        }
        if (type == Long.TYPE) {
            return 0L;
        }
        if (type == Double.TYPE) {
            return 0.0D;
        }
        if (type == Float.TYPE) {
            return 0.0F;
        }
        return null;
    }
}
