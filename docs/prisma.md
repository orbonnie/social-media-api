### Steps to initiate the DB

1. npx prisma generate (generate the client)
2. npx prisma migrate dev (create the tables)
   - --name init (can add a comment like this)
3. npx prisma db seed (seed the tables)
