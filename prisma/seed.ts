import { PrismaClient } from "@prisma/client";
const prisma =  new PrismaClient();


const main =async()=> {
    await prisma.user.createMany({
        data: [
  {
    email_id: "alice@example.com",
    password: "password123",
    name: "Alice Johnson",
    phone_number: "1234567890"
  },
  {
    email_id: "bob@example.com",
    password: "securepass456",
    name: "Bob Smith",
    phone_number: "9876543210"
  },
  {
    email_id: "carol@example.com",
    password: "mysecret789",
    name: "Carol Lee",
    phone_number: "5551234567"
  },
  {
    email_id: "david@example.com",
    password: "davidpass321",
    name: "David Kim",
    phone_number: "2223334444"
  },
  {
    email_id: "emma@example.com",
    password: "emma2025",
    name: "Emma Watson",
    phone_number: "3334445555"
  },
  {
    email_id: "frank@example.com",
    password: "frankpass654",
    name: "Frank Miller",
    phone_number: "4445556666"
  },
  {
    email_id: "grace@example.com",
    password: "gracepass987",
    name: "Grace Hopper",
    phone_number: "5556667777"
  },
  {
    email_id: "henry@example.com",
    password: "henrypass111",
    name: "Henry Ford",
    phone_number: "6667778888"
  }
],skipDuplicates: true,
    });
}

main()
.then(()=> {
    console.log("Seeding completed");
}).catch((e) => {
    console.error("Seeding failed", e);
}).finally(async () => {
    await prisma.$disconnect();
});