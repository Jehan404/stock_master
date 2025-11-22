# Database Setup Guide (Supabase + Prisma)

Follow these steps to connect your StockMaster application to a live PostgreSQL database using Supabase.

## 1. Create a Supabase Project
1. Go to [Supabase](https://supabase.com/) and sign in.
2. Click **"New Project"**.
3. Choose your organization, give it a name (e.g., `StockMaster`), and set a strong database password.
4. Select a region close to you.
5. Click **"Create new project"**.

## 2. Get Connection Strings
Once your project is ready (it takes a minute):
1. Go to **Project Settings** (cog icon at the bottom left).
2. Click on **Database** in the sidebar.
3. Under **Connection parameters**, look for the **Connection String** section.
4. Click on the **URI** tab.
5. You will see two connection modes: **Transaction** and **Session**.

## 3. Update `.env` File
Open the `.env` file in your project root (`c:\Users\DELL\Desktop\odoo\.env`).

1. **DATABASE_URL**: Copy the **Transaction** connection string (port 6543) and paste it here. Replace `[YOUR-PASSWORD]` with the password you set in Step 1.
   ```env
   DATABASE_URL="postgres://postgres.[project-ref]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres?pgbouncer=true"
   ```
   *Note: Ensure `?pgbouncer=true` is at the end if you are using the Transaction pooler.*

2. **DIRECT_URL**: Copy the **Session** connection string (port 5432) and paste it here. Replace `[YOUR-PASSWORD]` with the password you set in Step 1.
   ```env
   DIRECT_URL="postgres://postgres.[project-ref]:[password]@aws-0-[region].pooler.supabase.com:5432/postgres"
   ```

## 4. Push Schema to Database
Now that your environment variables are set, run the following command in your terminal to create the tables in your Supabase database:

```bash
npx prisma db push
```

## 5. Verify
1. Run the development server: `npm run dev`
2. Go to `http://localhost:3000/products`.
3. Try creating a product. It should now save to the database!

## Troubleshooting
- **Password issues**: If you have special characters in your password, you might need to URL-encode them.
- **Connection timeout**: Ensure your IP is allowed in Supabase (Network Restrictions), or allow all IPs (0.0.0.0/0) for development.
