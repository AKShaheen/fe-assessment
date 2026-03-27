import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.attendanceRecord.deleteMany();
  await prisma.student.deleteMany();
  await prisma.program.deleteMany();

  const cosmetology = await prisma.program.create({
    data: {
      name: 'Cosmetology',
      description: 'Full cosmetology license program covering hair, skin, and nails',
      total_hours: 1000,
      status: 'active',
    },
  });

  const barbering = await prisma.program.create({
    data: {
      name: 'Barbering',
      description: 'Professional barbering program',
      total_hours: 1500,
      status: 'active',
    },
  });

  const esthetics = await prisma.program.create({
    data: {
      name: 'Esthetics',
      description: 'Skincare and esthetics certification',
      total_hours: 600,
      status: 'active',
    },
  });

  const nailTech = await prisma.program.create({
    data: {
      name: 'Nail Technology',
      description: 'Nail care and art certification program',
      total_hours: 400,
      status: 'archived',
    },
  });

  const students = await Promise.all([
    prisma.student.create({
      data: {
        first_name: 'Sarah', last_name: 'Johnson', email: 'sarah.johnson@example.com',
        phone: '+1-555-0101', status: 'active', program_id: cosmetology.id, current_hours: 450,
        address: '123 Main St', city: 'Los Angeles', state: 'CA', zip_code: '90001',
        date_of_birth: new Date('1998-03-15'), gender: 'female',
      },
    }),
    prisma.student.create({
      data: {
        first_name: 'Marcus', last_name: 'Williams', email: 'marcus.w@example.com',
        phone: '+1-555-0102', status: 'active', program_id: barbering.id, current_hours: 820,
        address: '456 Oak Ave', city: 'Los Angeles', state: 'CA', zip_code: '90002',
        date_of_birth: new Date('1995-07-22'), gender: 'male',
      },
    }),
    prisma.student.create({
      data: {
        first_name: 'Emily', last_name: 'Chen', email: 'emily.chen@example.com',
        phone: '+1-555-0103', status: 'active', program_id: esthetics.id, current_hours: 580,
        address: '789 Pine Rd', city: 'San Francisco', state: 'CA', zip_code: '94101',
        date_of_birth: new Date('2000-11-08'), gender: 'female',
      },
    }),
    prisma.student.create({
      data: {
        first_name: 'James', last_name: 'Rodriguez', email: 'james.r@example.com',
        phone: '+1-555-0104', status: 'active', program_id: cosmetology.id, current_hours: 125,
        address: '321 Elm St', city: 'San Diego', state: 'CA', zip_code: '92101',
        date_of_birth: new Date('1999-01-30'), gender: 'male',
      },
    }),
    prisma.student.create({
      data: {
        first_name: 'Aisha', last_name: 'Patel', email: 'aisha.p@example.com',
        phone: '+1-555-0105', status: 'inactive', program_id: barbering.id, current_hours: 300,
        address: '654 Maple Dr', city: 'Los Angeles', state: 'CA', zip_code: '90003',
        date_of_birth: new Date('1997-09-14'), gender: 'female',
        notes: 'On leave - personal reasons',
      },
    }),
    prisma.student.create({
      data: {
        first_name: 'David', last_name: 'Kim', email: 'david.kim@example.com',
        phone: '+1-555-0106', status: 'graduated', program_id: esthetics.id, current_hours: 600,
        address: '987 Cedar Ln', city: 'Sacramento', state: 'CA', zip_code: '95801',
        date_of_birth: new Date('1996-05-20'), gender: 'male',
      },
    }),
    prisma.student.create({
      data: {
        first_name: 'Olivia', last_name: 'Martinez', email: 'olivia.m@example.com',
        phone: '+1-555-0107', status: 'active', program_id: cosmetology.id, current_hours: 780,
        address: '147 Birch St', city: 'Los Angeles', state: 'CA', zip_code: '90004',
        date_of_birth: new Date('1998-12-03'), gender: 'female',
      },
    }),
    prisma.student.create({
      data: {
        first_name: 'Liam', last_name: 'Thompson', email: 'liam.t@example.com',
        phone: '+1-555-0108', status: 'active', program_id: barbering.id, current_hours: 50,
        address: '258 Walnut Ave', city: 'San Jose', state: 'CA', zip_code: '95101',
        date_of_birth: new Date('2001-04-17'), gender: 'male',
      },
    }),
    prisma.student.create({
      data: {
        first_name: 'Sofia', last_name: 'Nguyen', email: 'sofia.n@example.com',
        phone: '+1-555-0109', status: 'inactive', program_id: nailTech.id, current_hours: 200,
        address: '369 Spruce Ct', city: 'Oakland', state: 'CA', zip_code: '94601',
        date_of_birth: new Date('1999-08-25'), gender: 'female',
        notes: 'Program archived - transferring to Cosmetology',
      },
    }),
    prisma.student.create({
      data: {
        first_name: 'Noah', last_name: 'Brown', email: 'noah.b@example.com',
        phone: '+1-555-0110', status: 'graduated', program_id: cosmetology.id, current_hours: 1000,
        address: '741 Ash Blvd', city: 'Fresno', state: 'CA', zip_code: '93701',
        date_of_birth: new Date('1994-02-11'), gender: 'male',
      },
    }),
    prisma.student.create({
      data: {
        first_name: 'Isabella', last_name: 'Garcia', email: 'isabella.g@example.com',
        phone: '+1-555-0111', status: 'active', program_id: esthetics.id, current_hours: 320,
        city: 'Long Beach', state: 'CA', zip_code: '90801',
        date_of_birth: new Date('2000-06-09'), gender: 'female',
      },
    }),
    prisma.student.create({
      data: {
        first_name: 'Ethan', last_name: 'Davis', email: 'ethan.d@example.com',
        phone: '+1-555-0112', status: 'active', program_id: barbering.id, current_hours: 1100,
        address: '852 Poplar Way', city: 'Los Angeles', state: 'CA', zip_code: '90005',
        date_of_birth: new Date('1997-10-28'), gender: 'male',
      },
    }),
  ]);

  // Generate attendance records for the past 7 days
  const today = new Date();
  const recentDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    return d;
  });

  const activeStudents = students.filter((s) => s.status === 'active');

  for (const student of activeStudents) {
    for (const day of recentDays) {
      if (Math.random() > 0.7) continue;

      const clockIn = new Date(day);
      clockIn.setHours(8 + Math.floor(Math.random() * 2), Math.floor(Math.random() * 60), 0, 0);

      const isToday = day.toDateString() === today.toDateString();
      const isClockedIn = isToday && Math.random() > 0.5;

      const clockOut = isClockedIn
        ? null
        : (() => {
            const out = new Date(clockIn);
            out.setHours(clockIn.getHours() + 6 + Math.floor(Math.random() * 3));
            return out;
          })();

      const totalHours = clockOut
        ? (clockOut.getTime() - clockIn.getTime()) / (1000 * 60 * 60)
        : null;

      await prisma.attendanceRecord.create({
        data: {
          student_id: student.id,
          date: day,
          clock_in: clockIn,
          clock_out: clockOut,
          total_hours: totalHours ? Math.round(totalHours * 100) / 100 : null,
        },
      });
    }
  }

  console.log('Seed complete!');
  console.log(`Created ${await prisma.program.count()} programs`);
  console.log(`Created ${await prisma.student.count()} students`);
  console.log(`Created ${await prisma.attendanceRecord.count()} attendance records`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
