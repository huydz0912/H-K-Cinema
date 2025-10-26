// server/seed.js
const mongoose = require('mongoose');
const Movie = require('./src/models/movie');
require('dotenv').config();

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Kết nối MongoDB thành công');

    await Movie.deleteMany({});
    console.log('🗑️ Đã xóa dữ liệu cũ trong collection movies');

    await Movie.insertMany([
      // ==== 10 PHIM GỐC ====
      {
        title: 'Interstellar',
        description:
          'Bộ phim khoa học viễn tưởng sử thi kể về nhóm phi hành gia được cử đi xuyên qua lỗ sâu để tìm kiếm hành tinh mới, khi Trái Đất dần trở nên không thể sinh sống.',
        duration: 169,
        releaseDate: new Date('2014-11-07'),
        endDate: new Date('2030-03-01'),
        genre: 'Sci-Fi, Drama',
        cast: 'Matthew McConaughey, Anne Hathaway, Jessica Chastain',
        director: 'Christopher Nolan',
        language: 'English',
        image: 'https://image.tmdb.org/t/p/w600_and_h900_bestv2/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg',
      },
      {
        title: 'The Dark Knight',
        description:
          'Batman phải đối đầu với Joker – một tội phạm thiên tài gieo rắc hỗn loạn cho Gotham.',
        duration: 152,
        releaseDate: new Date('2008-07-18'),
        endDate: new Date('2030-12-31'),
        genre: 'Action, Crime, Drama',
        cast: 'Christian Bale, Heath Ledger, Aaron Eckhart',
        director: 'Christopher Nolan',
        language: 'English',
        image: 'https://image.tmdb.org/t/p/w600_and_h900_bestv2/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
      },
      {
        title: 'Avengers: Endgame',
        description:
          'Sau khi Thanos hủy diệt một nửa vũ trụ, các siêu anh hùng còn lại tập hợp cho trận chiến cuối cùng.',
        duration: 181,
        releaseDate: new Date('2019-04-26'),
        endDate: new Date('2030-12-31'),
        genre: 'Action, Adventure, Sci-Fi',
        cast: 'Robert Downey Jr., Chris Evans, Scarlett Johansson',
        director: 'Anthony Russo, Joe Russo',
        language: 'English',
        image: 'https://image.tmdb.org/t/p/w600_and_h900_bestv2/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
      },
      {
        title: 'Joker',
        description:
          'Arthur Fleck – một người đàn ông bị xã hội ruồng bỏ, dần biến thành Joker, biểu tượng hỗn loạn.',
        duration: 122,
        releaseDate: new Date('2019-10-04'),
        endDate: new Date('2030-12-31'),
        genre: 'Crime, Drama, Thriller',
        cast: 'Joaquin Phoenix, Robert De Niro, Zazie Beetz',
        director: 'Todd Phillips',
        language: 'English',
        image: 'https://image.tmdb.org/t/p/w600_and_h900_bestv2/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg',
      },
      {
        title: 'Dune: Part Two',
        description: 'Paul Atreides hợp nhất cùng người Fremen để chống lại các thế lực hùng mạnh.',
        duration: 165,
        releaseDate: new Date('2024-03-01'),
        endDate: new Date('2030-12-31'),
        genre: 'Sci-Fi, Adventure',
        cast: 'Timothée Chalamet, Zendaya, Rebecca Ferguson',
        director: 'Denis Villeneuve',
        language: 'English',
        image: 'https://image.tmdb.org/t/p/w600_and_h900_bestv2/8bcoRX3hQRHufLPSDREdvr3YMXx.jpg',
      },
      {
        title: 'Deadpool & Wolverine',
        description:
          'Deadpool kết hợp với Wolverine trong một hành trình đa vũ trụ đầy bạo lực, hài hước và cảm xúc.',
        duration: 127,
        releaseDate: new Date('2025-07-25'), // Coming Soon
        endDate: new Date('2031-01-01'),
        genre: 'Action, Comedy, Sci-Fi',
        cast: 'Ryan Reynolds, Hugh Jackman, Emma Corrin',
        director: 'Shawn Levy',
        language: 'English',
        image: 'https://image.tmdb.org/t/p/w600_and_h900_bestv2/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg',
      },
      {
        title: 'Gladiator II',
        description:
          'Tiếp nối kiệt tác năm 2000, câu chuyện về Lucius trong thời kỳ hỗn loạn của La Mã.',
        duration: 158,
        releaseDate: new Date('2024-11-22'), // Coming Soon
        endDate: new Date('2031-01-01'),
        genre: 'Action, Drama, History',
        cast: 'Paul Mescal, Denzel Washington, Pedro Pascal',
        director: 'Ridley Scott',
        language: 'English',
        image: 'https://image.tmdb.org/t/p/w600_and_h900_bestv2/euYIwmwkmz95mnXvufEmbL6ovhZ.jpg',
      },

      // ==== 10 PHIM MỚI ====
      {
        title: 'Inception',
        description:
          'Dom Cobb là kẻ trộm bậc thầy có khả năng xâm nhập giấc mơ để đánh cắp bí mật.',
        duration: 148,
        releaseDate: new Date('2010-07-16'),
        endDate: new Date('2030-12-31'),
        genre: 'Action, Sci-Fi, Thriller',
        cast: 'Leonardo DiCaprio, Joseph Gordon-Levitt, Ellen Page',
        director: 'Christopher Nolan',
        language: 'English',
        image: 'https://image.tmdb.org/t/p/w600_and_h900_bestv2/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg',
      },
      {
        title: 'Spider-Man: No Way Home',
        description: 'Peter Parker mở cánh cửa đa vũ trụ với Doctor Strange, dẫn đến sự hỗn loạn.',
        duration: 148,
        releaseDate: new Date('2021-12-17'),
        endDate: new Date('2030-12-31'),
        genre: 'Action, Adventure, Sci-Fi',
        cast: 'Tom Holland, Zendaya, Benedict Cumberbatch',
        director: 'Jon Watts',
        language: 'English',
        image: 'https://image.tmdb.org/t/p/w600_and_h900_bestv2/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg',
      },
      {
        title: 'Black Panther: Wakanda Forever',
        description: 'Người dân Wakanda bảo vệ vương quốc sau cái chết của vua T’Challa.',
        duration: 161,
        releaseDate: new Date('2022-11-11'),
        endDate: new Date('2030-12-31'),
        genre: 'Action, Adventure, Drama',
        cast: 'Letitia Wright, Lupita Nyong’o, Danai Gurira',
        director: 'Ryan Coogler',
        language: 'English',
        image: 'https://image.tmdb.org/t/p/w600_and_h900_bestv2/ps2oKfhY6DL3alynlSqY97gHSsg.jpg',
      },
      {
        title: 'The Batman',
        description: 'Batman điều tra sát nhân hàng loạt và phát hiện tham nhũng tại Gotham.',
        duration: 176,
        releaseDate: new Date('2022-03-04'),
        endDate: new Date('2030-12-31'),
        genre: 'Action, Crime, Drama',
        cast: 'Robert Pattinson, Zoë Kravitz, Paul Dano',
        director: 'Matt Reeves',
        language: 'English',
        image: 'https://image.tmdb.org/t/p/w600_and_h900_bestv2/74xTEgt7R36Fpooo50r9T25onhq.jpg',
      },
      {
        title: 'Doctor Strange in the Multiverse of Madness',
        description: 'Doctor Strange nhờ Wanda giúp đỡ khi đa vũ trụ bị xé toạc.',
        duration: 126,
        releaseDate: new Date('2022-05-06'),
        endDate: new Date('2030-12-31'),
        genre: 'Action, Adventure, Fantasy',
        cast: 'Benedict Cumberbatch, Elizabeth Olsen, Xochitl Gomez',
        director: 'Sam Raimi',
        language: 'English',
        image: 'https://image.tmdb.org/t/p/w600_and_h900_bestv2/wRnbWt44nKjsFPrqSmwYki5vZtF.jpg',
      },
      {
        title: 'Frozen II',
        description: 'Anna, Elsa và Olaf rời khỏi Arendelle để tìm nguồn gốc sức mạnh của Elsa.',
        duration: 103,
        releaseDate: new Date('2019-11-22'),
        endDate: new Date('2030-12-31'),
        genre: 'Animation, Family, Fantasy',
        cast: 'Idina Menzel, Kristen Bell, Josh Gad',
        director: 'Chris Buck, Jennifer Lee',
        language: 'English',
        image: 'https://image.tmdb.org/t/p/w600_and_h900_bestv2/mINJaa34MtknCYl5AjtNJzWj8cD.jpg',
      },
      {
        title: 'Minions: The Rise of Gru',
        description: 'Gru thuở nhỏ và hành trình trở thành ác nhân cùng đội quân Minions.',
        duration: 87,
        releaseDate: new Date('2022-07-01'),
        endDate: new Date('2030-12-31'),
        genre: 'Animation, Comedy, Family',
        cast: 'Steve Carell, Pierre Coffin, Taraji P. Henson',
        director: 'Kyle Balda',
        language: 'English',
        image: 'https://image.tmdb.org/t/p/w600_and_h900_bestv2/wKiOkZTN9lUUUNZLmtnwubZYONg.jpg',
      },
      {
        title: 'Shang-Chi and the Legend of the Ten Rings',
        description: 'Shang-Chi đối mặt quá khứ với tổ chức Thập Hoàn.',
        duration: 132,
        releaseDate: new Date('2021-09-03'),
        endDate: new Date('2030-12-31'),
        genre: 'Action, Adventure, Fantasy',
        cast: 'Simu Liu, Tony Leung Chiu-wai, Awkwafina',
        director: 'Destin Daniel Cretton',
        language: 'English',
        image: 'https://image.tmdb.org/t/p/w600_and_h900_bestv2/1BIoJGKbXjdFDAqUEiA2VHqkK1Z.jpg',
      },
      {
        title: 'Guardians of the Galaxy Vol. 3',
        description: 'Star-Lord và đồng đội đối mặt nhiệm vụ mới để bảo vệ Rocket và vũ trụ.',
        duration: 150,
        releaseDate: new Date('2023-05-05'),
        endDate: new Date('2030-12-31'),
        genre: 'Action, Adventure, Comedy',
        cast: 'Chris Pratt, Zoe Saldana, Dave Bautista',
        director: 'James Gunn',
        language: 'English',
        image: 'https://image.tmdb.org/t/p/w600_and_h900_bestv2/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg',
      },
      {
        title: 'The Lion King (Live Action)',
        description: 'Simba từ một hoàng tử lưu lạc trở thành vua của Vương quốc Sư Tử.',
        duration: 118,
        releaseDate: new Date('2019-07-19'),
        endDate: new Date('2030-12-31'),
        genre: 'Adventure, Drama, Family',
        cast: 'Donald Glover, Beyoncé, James Earl Jones',
        director: 'Jon Favreau',
        language: 'English',
        image: 'https://image.tmdb.org/t/p/w600_and_h900_bestv2/2bXbqYdUdNVa8VIWXVfclP2ICtT.jpg',
      },
    ]);

    console.log('✅ Seed thành công!');
    mongoose.connection.close();
  } catch (err) {
    console.error('❌ Lỗi khi seed:', err);
    mongoose.connection.close();
  }
}

seed();
