import { PrismaClient } from "@prisma/client/extension";

export const TestInsert = async () => {
  try {
    const prisma = new PrismaClient();
    await prisma.test.create({
      data: {
        name: "name1",
      },
    });
  } catch (error) {}
};
