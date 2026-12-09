// ============================================================
// Dữ liệu từ vựng Tiếng Anh lớp 7 - theo 12 Unit (Global Success)
// Mỗi từ gồm: id, word, ipa, pos (từ loại), meaningVi, example
// ============================================================

const VOCAB_DATA = {
  units: [
    {
      id: 1, title: "Hobbies", titleVi: "Sở thích",
      words: [
        { id:"u1w1", word:"hobby", ipa:"/ˈhɒbi/", pos:"n", meaningVi:"sở thích", example:"Reading is my hobby." },
        { id:"u1w2", word:"collect", ipa:"/kəˈlekt/", pos:"v", meaningVi:"sưu tầm", example:"He collects coins." },
        { id:"u1w3", word:"paint", ipa:"/peɪnt/", pos:"v", meaningVi:"vẽ tranh", example:"She loves to paint pictures." },
        { id:"u1w4", word:"play chess", ipa:"/pleɪ tʃes/", pos:"v.phr", meaningVi:"chơi cờ vua", example:"We play chess after school." },
        { id:"u1w5", word:"grow plants", ipa:"/ɡrəʊ plɑːnts/", pos:"v.phr", meaningVi:"trồng cây", example:"My grandfather grows plants in the garden." },
        { id:"u1w6", word:"keep fit", ipa:"/kiːp fɪt/", pos:"v.phr", meaningVi:"giữ dáng, giữ sức khỏe", example:"Jogging helps me keep fit." },
        { id:"u1w7", word:"favourite", ipa:"/ˈfeɪvərɪt/", pos:"adj", meaningVi:"yêu thích nhất", example:"Football is my favourite sport." },
        { id:"u1w8", word:"interesting", ipa:"/ˈɪntrəstɪŋ/", pos:"adj", meaningVi:"thú vị", example:"This hobby is very interesting." },
        { id:"u1w9", word:"boring", ipa:"/ˈbɔːrɪŋ/", pos:"adj", meaningVi:"nhàm chán", example:"Watching TV all day is boring." },
        { id:"u1w10", word:"free time", ipa:"/friː taɪm/", pos:"n", meaningVi:"thời gian rảnh", example:"I read books in my free time." },
        { id:"u1w11", word:"make models", ipa:"/meɪk ˈmɒdlz/", pos:"v.phr", meaningVi:"làm mô hình", example:"He makes models of cars." },
        { id:"u1w12", word:"photography", ipa:"/fəˈtɒɡrəfi/", pos:"n", meaningVi:"nhiếp ảnh", example:"Photography is a creative hobby." },
        { id:"u1w13", word:"skateboard", ipa:"/ˈskeɪtbɔːd/", pos:"v", meaningVi:"trượt ván", example:"They skateboard in the park." },
        { id:"u1w14", word:"exciting", ipa:"/ɪkˈsaɪtɪŋ/", pos:"adj", meaningVi:"hào hứng, thú vị", example:"Rock climbing is exciting." },
        { id:"u1w15", word:"spend time", ipa:"/spend taɪm/", pos:"v.phr", meaningVi:"dành thời gian", example:"I spend time with my family." }
      ]
    },
    {
      id: 2, title: "Healthy living", titleVi: "Sống khỏe mạnh",
      words: [
        { id:"u2w1", word:"healthy", ipa:"/ˈhelθi/", pos:"adj", meaningVi:"khỏe mạnh", example:"Eating vegetables makes you healthy." },
        { id:"u2w2", word:"exercise", ipa:"/ˈeksəsaɪz/", pos:"v/n", meaningVi:"tập thể dục", example:"I exercise every morning." },
        { id:"u2w3", word:"diet", ipa:"/ˈdaɪət/", pos:"n", meaningVi:"chế độ ăn", example:"A balanced diet is important." },
        { id:"u2w4", word:"vitamin", ipa:"/ˈvɪtəmɪn/", pos:"n", meaningVi:"vitamin", example:"Fruit has a lot of vitamins." },
        { id:"u2w5", word:"junk food", ipa:"/dʒʌŋk fuːd/", pos:"n", meaningVi:"đồ ăn vặt không tốt", example:"Junk food is bad for you." },
        { id:"u2w6", word:"sleep", ipa:"/sliːp/", pos:"v/n", meaningVi:"ngủ", example:"Children need enough sleep." },
        { id:"u2w7", word:"energetic", ipa:"/ˌenəˈdʒetɪk/", pos:"adj", meaningVi:"tràn đầy năng lượng", example:"She feels energetic after running." },
        { id:"u2w8", word:"habit", ipa:"/ˈhæbɪt/", pos:"n", meaningVi:"thói quen", example:"Brushing teeth is a good habit." },
        { id:"u2w9", word:"fit", ipa:"/fɪt/", pos:"adj", meaningVi:"khỏe, cân đối", example:"Swimming keeps you fit." },
        { id:"u2w10", word:"weak", ipa:"/wiːk/", pos:"adj", meaningVi:"yếu", example:"He felt weak after the illness." },
        { id:"u2w11", word:"balanced", ipa:"/ˈbælənst/", pos:"adj", meaningVi:"cân bằng", example:"Eat a balanced meal every day." },
        { id:"u2w12", word:"drink water", ipa:"/drɪŋk ˈwɔːtə/", pos:"v.phr", meaningVi:"uống nước", example:"Drink enough water every day." },
        { id:"u2w13", word:"illness", ipa:"/ˈɪlnəs/", pos:"n", meaningVi:"bệnh tật", example:"Good food prevents illness." },
        { id:"u2w14", word:"rest", ipa:"/rest/", pos:"v/n", meaningVi:"nghỉ ngơi", example:"You should rest after studying." },
        { id:"u2w15", word:"strong", ipa:"/strɒŋ/", pos:"adj", meaningVi:"khỏe mạnh, chắc chắn", example:"Milk makes your bones strong." }
      ]
    },
    {
      id: 3, title: "Community service", titleVi: "Hoạt động cộng đồng",
      words: [
        { id:"u3w1", word:"volunteer", ipa:"/ˌvɒlənˈtɪə/", pos:"n/v", meaningVi:"tình nguyện viên", example:"She is a volunteer at the hospital." },
        { id:"u3w2", word:"community", ipa:"/kəˈmjuːnəti/", pos:"n", meaningVi:"cộng đồng", example:"We help our community." },
        { id:"u3w3", word:"donate", ipa:"/dəʊˈneɪt/", pos:"v", meaningVi:"quyên góp", example:"They donate clothes to poor children." },
        { id:"u3w4", word:"clean up", ipa:"/kliːn ʌp/", pos:"v.phr", meaningVi:"dọn dẹp", example:"We clean up the park every month." },
        { id:"u3w5", word:"help out", ipa:"/help aʊt/", pos:"v.phr", meaningVi:"giúp đỡ", example:"He helps out at the shelter." },
        { id:"u3w6", word:"elderly", ipa:"/ˈeldəli/", pos:"adj/n", meaningVi:"người cao tuổi", example:"We visit elderly people." },
        { id:"u3w7", word:"charity", ipa:"/ˈtʃærəti/", pos:"n", meaningVi:"từ thiện", example:"The charity collects money for schools." },
        { id:"u3w8", word:"recycle", ipa:"/ˌriːˈsaɪkl/", pos:"v", meaningVi:"tái chế", example:"We recycle paper and bottles." },
        { id:"u3w9", word:"kind", ipa:"/kaɪnd/", pos:"adj", meaningVi:"tốt bụng", example:"She is very kind to others." },
        { id:"u3w10", word:"raise money", ipa:"/reɪz ˈmʌni/", pos:"v.phr", meaningVi:"gây quỹ", example:"We raise money for sick children." },
        { id:"u3w11", word:"support", ipa:"/səˈpɔːt/", pos:"v", meaningVi:"hỗ trợ", example:"We support our neighbours." },
        { id:"u3w12", word:"shelter", ipa:"/ˈʃeltə/", pos:"n", meaningVi:"nơi trú ẩn", example:"They work at an animal shelter." },
        { id:"u3w13", word:"generous", ipa:"/ˈdʒenərəs/", pos:"adj", meaningVi:"hào phóng", example:"He is generous and shares his food." },
        { id:"u3w14", word:"neighbourhood", ipa:"/ˈneɪbəhʊd/", pos:"n", meaningVi:"khu phố", example:"Our neighbourhood is friendly." },
        { id:"u3w15", word:"project", ipa:"/ˈprɒdʒekt/", pos:"n", meaningVi:"dự án", example:"Our class has a community project." }
      ]
    },
    {
      id: 4, title: "Music and arts", titleVi: "Âm nhạc và nghệ thuật",
      words: [
        { id:"u4w1", word:"musician", ipa:"/mjuˈzɪʃn/", pos:"n", meaningVi:"nhạc sĩ, nhạc công", example:"He wants to be a musician." },
        { id:"u4w2", word:"instrument", ipa:"/ˈɪnstrəmənt/", pos:"n", meaningVi:"nhạc cụ", example:"She plays a musical instrument." },
        { id:"u4w3", word:"painting", ipa:"/ˈpeɪntɪŋ/", pos:"n", meaningVi:"bức tranh", example:"This painting is beautiful." },
        { id:"u4w4", word:"talented", ipa:"/ˈtæləntɪd/", pos:"adj", meaningVi:"tài năng", example:"He is a talented singer." },
        { id:"u4w5", word:"perform", ipa:"/pəˈfɔːm/", pos:"v", meaningVi:"biểu diễn", example:"They perform on stage tonight." },
        { id:"u4w6", word:"concert", ipa:"/ˈkɒnsət/", pos:"n", meaningVi:"buổi hòa nhạc", example:"We went to a concert." },
        { id:"u4w7", word:"gallery", ipa:"/ˈɡæləri/", pos:"n", meaningVi:"phòng trưng bày", example:"The gallery shows modern art." },
        { id:"u4w8", word:"sculpture", ipa:"/ˈskʌlptʃə/", pos:"n", meaningVi:"tác phẩm điêu khắc", example:"The sculpture is very old." },
        { id:"u4w9", word:"rhythm", ipa:"/ˈrɪðəm/", pos:"n", meaningVi:"nhịp điệu", example:"I love the rhythm of this song." },
        { id:"u4w10", word:"melody", ipa:"/ˈmelədi/", pos:"n", meaningVi:"giai điệu", example:"The melody is soft and sweet." },
        { id:"u4w11", word:"band", ipa:"/bænd/", pos:"n", meaningVi:"ban nhạc", example:"He is in a rock band." },
        { id:"u4w12", word:"well-known", ipa:"/ˌwel ˈnəʊn/", pos:"adj", meaningVi:"nổi tiếng", example:"She is a well-known artist." },
        { id:"u4w13", word:"creative", ipa:"/kriˈeɪtɪv/", pos:"adj", meaningVi:"sáng tạo", example:"Artists are very creative." },
        { id:"u4w14", word:"draw", ipa:"/drɔː/", pos:"v", meaningVi:"vẽ", example:"I like to draw animals." },
        { id:"u4w15", word:"exhibition", ipa:"/ˌeksɪˈbɪʃn/", pos:"n", meaningVi:"triển lãm", example:"We visited an art exhibition." }
      ]
    },
    {
      id: 5, title: "Food and drink", titleVi: "Đồ ăn và thức uống",
      words: [
        { id:"u5w1", word:"delicious", ipa:"/dɪˈlɪʃəs/", pos:"adj", meaningVi:"ngon", example:"This soup is delicious." },
        { id:"u5w2", word:"recipe", ipa:"/ˈresəpi/", pos:"n", meaningVi:"công thức nấu ăn", example:"She has a new recipe." },
        { id:"u5w3", word:"ingredient", ipa:"/ɪnˈɡriːdiənt/", pos:"n", meaningVi:"nguyên liệu", example:"Rice is the main ingredient." },
        { id:"u5w4", word:"boil", ipa:"/bɔɪl/", pos:"v", meaningVi:"luộc", example:"Boil the eggs for ten minutes." },
        { id:"u5w5", word:"fry", ipa:"/fraɪ/", pos:"v", meaningVi:"chiên", example:"We fry the fish in oil." },
        { id:"u5w6", word:"spring roll", ipa:"/sprɪŋ rəʊl/", pos:"n", meaningVi:"nem/chả giò", example:"Spring rolls are tasty." },
        { id:"u5w7", word:"sour", ipa:"/ˈsaʊə/", pos:"adj", meaningVi:"chua", example:"The lemon tastes sour." },
        { id:"u5w8", word:"sweet", ipa:"/swiːt/", pos:"adj", meaningVi:"ngọt", example:"Mangoes are very sweet." },
        { id:"u5w9", word:"spicy", ipa:"/ˈspaɪsi/", pos:"adj", meaningVi:"cay", example:"This soup is too spicy for me." },
        { id:"u5w10", word:"tablespoon", ipa:"/ˈteɪblspuːn/", pos:"n", meaningVi:"muỗng canh", example:"Add two tablespoons of sugar." },
        { id:"u5w11", word:"slice", ipa:"/slaɪs/", pos:"v/n", meaningVi:"thái lát", example:"Slice the bread, please." },
        { id:"u5w12", word:"menu", ipa:"/ˈmenjuː/", pos:"n", meaningVi:"thực đơn", example:"Can I see the menu?" },
        { id:"u5w13", word:"snack", ipa:"/snæk/", pos:"n", meaningVi:"đồ ăn nhẹ", example:"I eat a snack after school." },
        { id:"u5w14", word:"flavour", ipa:"/ˈfleɪvə/", pos:"n", meaningVi:"hương vị", example:"I love the flavour of mango." },
        { id:"u5w15", word:"meal", ipa:"/miːl/", pos:"n", meaningVi:"bữa ăn", example:"Breakfast is my favourite meal." }
      ]
    },
    {
      id: 6, title: "A visit to a school", titleVi: "Một chuyến thăm trường học",
      words: [
        { id:"u6w1", word:"campus", ipa:"/ˈkæmpəs/", pos:"n", meaningVi:"khuôn viên trường", example:"The campus is very big." },
        { id:"u6w2", word:"uniform", ipa:"/ˈjuːnɪfɔːm/", pos:"n", meaningVi:"đồng phục", example:"Students wear a uniform." },
        { id:"u6w3", word:"timetable", ipa:"/ˈtaɪmteɪbl/", pos:"n", meaningVi:"thời khóa biểu", example:"Check your timetable for today." },
        { id:"u6w4", word:"subject", ipa:"/ˈsʌbdʒɪkt/", pos:"n", meaningVi:"môn học", example:"Maths is my favourite subject." },
        { id:"u6w5", word:"principal", ipa:"/ˈprɪnsəpl/", pos:"n", meaningVi:"hiệu trưởng", example:"The principal welcomed the visitors." },
        { id:"u6w6", word:"library", ipa:"/ˈlaɪbrəri/", pos:"n", meaningVi:"thư viện", example:"We borrow books from the library." },
        { id:"u6w7", word:"laboratory", ipa:"/ləˈbɒrətri/", pos:"n", meaningVi:"phòng thí nghiệm", example:"We do experiments in the laboratory." },
        { id:"u6w8", word:"canteen", ipa:"/kænˈtiːn/", pos:"n", meaningVi:"căng tin", example:"We have lunch in the canteen." },
        { id:"u6w9", word:"classmate", ipa:"/ˈklɑːsmeɪt/", pos:"n", meaningVi:"bạn cùng lớp", example:"My classmates are friendly." },
        { id:"u6w10", word:"term", ipa:"/tɜːm/", pos:"n", meaningVi:"học kỳ", example:"The first term starts in September." },
        { id:"u6w11", word:"strict", ipa:"/strɪkt/", pos:"adj", meaningVi:"nghiêm khắc", example:"Our teacher is strict but kind." },
        { id:"u6w12", word:"schoolyard", ipa:"/ˈskuːljɑːd/", pos:"n", meaningVi:"sân trường", example:"We play in the schoolyard." },
        { id:"u6w13", word:"attend", ipa:"/əˈtend/", pos:"v", meaningVi:"tham dự, đi học", example:"I attend class every day." },
        { id:"u6w14", word:"extracurricular", ipa:"/ˌekstrəkəˈrɪkjələ/", pos:"adj", meaningVi:"ngoại khóa", example:"Football club is an extracurricular activity." },
        { id:"u6w15", word:"gym", ipa:"/dʒɪm/", pos:"n", meaningVi:"phòng thể chất", example:"We have PE class in the gym." }
      ]
    },
    {
      id: 7, title: "Traffic", titleVi: "Giao thông",
      words: [
        { id:"u7w1", word:"traffic jam", ipa:"/ˈtræfɪk dʒæm/", pos:"n", meaningVi:"kẹt xe", example:"There is a traffic jam every morning." },
        { id:"u7w2", word:"pedestrian", ipa:"/pəˈdestriən/", pos:"n", meaningVi:"người đi bộ", example:"Pedestrians cross at the light." },
        { id:"u7w3", word:"crossroad", ipa:"/ˈkrɒsrəʊd/", pos:"n", meaningVi:"ngã tư", example:"Turn left at the crossroad." },
        { id:"u7w4", word:"helmet", ipa:"/ˈhelmɪt/", pos:"n", meaningVi:"mũ bảo hiểm", example:"Always wear a helmet." },
        { id:"u7w5", word:"seatbelt", ipa:"/ˈsiːtbelt/", pos:"n", meaningVi:"dây an toàn", example:"Fasten your seatbelt, please." },
        { id:"u7w6", word:"speed limit", ipa:"/spiːd ˈlɪmɪt/", pos:"n", meaningVi:"giới hạn tốc độ", example:"Obey the speed limit." },
        { id:"u7w7", word:"traffic light", ipa:"/ˈtræfɪk laɪt/", pos:"n", meaningVi:"đèn giao thông", example:"Stop at the red traffic light." },
        { id:"u7w8", word:"vehicle", ipa:"/ˈviːəkl/", pos:"n", meaningVi:"phương tiện", example:"A bus is a large vehicle." },
        { id:"u7w9", word:"pavement", ipa:"/ˈpeɪvmənt/", pos:"n", meaningVi:"vỉa hè", example:"Walk on the pavement, not the road." },
        { id:"u7w10", word:"rush hour", ipa:"/rʌʃ ˈaʊə/", pos:"n", meaningVi:"giờ cao điểm", example:"The roads are busy at rush hour." },
        { id:"u7w11", word:"zebra crossing", ipa:"/ˈzebrə ˈkrɒsɪŋ/", pos:"n", meaningVi:"vạch qua đường", example:"Cross at the zebra crossing." },
        { id:"u7w12", word:"fine", ipa:"/faɪn/", pos:"n/v", meaningVi:"phạt tiền", example:"He got a fine for speeding." },
        { id:"u7w13", word:"overtake", ipa:"/ˌəʊvəˈteɪk/", pos:"v", meaningVi:"vượt xe", example:"Don't overtake on a bend." },
        { id:"u7w14", word:"congested", ipa:"/kənˈdʒestɪd/", pos:"adj", meaningVi:"đông đúc, tắc nghẽn", example:"The street is congested at 5pm." },
        { id:"u7w15", word:"signal", ipa:"/ˈsɪɡnəl/", pos:"n", meaningVi:"tín hiệu, xi-nhan", example:"Use your signal before turning." }
      ]
    },
    {
      id: 8, title: "Films", titleVi: "Phim ảnh",
      words: [
        { id:"u8w1", word:"cinema", ipa:"/ˈsɪnəmə/", pos:"n", meaningVi:"rạp chiếu phim", example:"We went to the cinema." },
        { id:"u8w2", word:"director", ipa:"/dəˈrektə/", pos:"n", meaningVi:"đạo diễn", example:"The director made a great film." },
        { id:"u8w3", word:"actor", ipa:"/ˈæktə/", pos:"n", meaningVi:"diễn viên nam", example:"He is a famous actor." },
        { id:"u8w4", word:"actress", ipa:"/ˈæktrəs/", pos:"n", meaningVi:"diễn viên nữ", example:"She is a talented actress." },
        { id:"u8w5", word:"comedy", ipa:"/ˈkɒmədi/", pos:"n", meaningVi:"phim hài", example:"I love watching comedies." },
        { id:"u8w6", word:"horror film", ipa:"/ˈhɒrə fɪlm/", pos:"n", meaningVi:"phim kinh dị", example:"Horror films scare me." },
        { id:"u8w7", word:"plot", ipa:"/plɒt/", pos:"n", meaningVi:"cốt truyện", example:"The plot is very exciting." },
        { id:"u8w8", word:"character", ipa:"/ˈkærəktə/", pos:"n", meaningVi:"nhân vật", example:"The main character is brave." },
        { id:"u8w9", word:"subtitle", ipa:"/ˈsʌbtaɪtl/", pos:"n", meaningVi:"phụ đề", example:"I read the subtitles." },
        { id:"u8w10", word:"screen", ipa:"/skriːn/", pos:"n", meaningVi:"màn hình", example:"The screen is very big." },
        { id:"u8w11", word:"animated film", ipa:"/ˈænɪmeɪtɪd fɪlm/", pos:"n", meaningVi:"phim hoạt hình", example:"Children love animated films." },
        { id:"u8w12", word:"review", ipa:"/rɪˈvjuː/", pos:"n", meaningVi:"bài đánh giá", example:"I read a film review." },
        { id:"u8w13", word:"scary", ipa:"/ˈskeəri/", pos:"adj", meaningVi:"đáng sợ", example:"The monster is scary." },
        { id:"u8w14", word:"moving", ipa:"/ˈmuːvɪŋ/", pos:"adj", meaningVi:"cảm động", example:"That was a moving story." },
        { id:"u8w15", word:"release", ipa:"/rɪˈliːs/", pos:"v", meaningVi:"phát hành", example:"The film will release next month." }
      ]
    },
    {
      id: 9, title: "Festivals around the world", titleVi: "Lễ hội trên thế giới",
      words: [
        { id:"u9w1", word:"festival", ipa:"/ˈfestɪvl/", pos:"n", meaningVi:"lễ hội", example:"We celebrate the festival together." },
        { id:"u9w2", word:"celebrate", ipa:"/ˈseləbreɪt/", pos:"v", meaningVi:"kỷ niệm, ăn mừng", example:"We celebrate New Year with family." },
        { id:"u9w3", word:"costume", ipa:"/ˈkɒstjuːm/", pos:"n", meaningVi:"trang phục", example:"Children wear colourful costumes." },
        { id:"u9w4", word:"parade", ipa:"/pəˈreɪd/", pos:"n", meaningVi:"diễu hành", example:"There is a parade in the street." },
        { id:"u9w5", word:"firework", ipa:"/ˈfaɪəwɜːk/", pos:"n", meaningVi:"pháo hoa", example:"We watch fireworks at midnight." },
        { id:"u9w6", word:"lantern", ipa:"/ˈlæntən/", pos:"n", meaningVi:"đèn lồng", example:"Kids carry lanterns at the festival." },
        { id:"u9w7", word:"tradition", ipa:"/trəˈdɪʃn/", pos:"n", meaningVi:"truyền thống", example:"This is an old tradition." },
        { id:"u9w8", word:"decorate", ipa:"/ˈdekəreɪt/", pos:"v", meaningVi:"trang trí", example:"We decorate the house for Tet." },
        { id:"u9w9", word:"custom", ipa:"/ˈkʌstəm/", pos:"n", meaningVi:"phong tục", example:"Giving lucky money is a custom." },
        { id:"u9w10", word:"harvest", ipa:"/ˈhɑːvɪst/", pos:"n", meaningVi:"mùa gặt", example:"The harvest festival is in autumn." },
        { id:"u9w11", word:"mask", ipa:"/mɑːsk/", pos:"n", meaningVi:"mặt nạ", example:"People wear masks at the carnival." },
        { id:"u9w12", word:"gather", ipa:"/ˈɡæðə/", pos:"v", meaningVi:"tụ họp", example:"Families gather for the festival." },
        { id:"u9w13", word:"gift", ipa:"/ɡɪft/", pos:"n", meaningVi:"món quà", example:"We give gifts to each other." },
        { id:"u9w14", word:"ceremony", ipa:"/ˈserəməni/", pos:"n", meaningVi:"buổi lễ", example:"The opening ceremony was beautiful." },
        { id:"u9w15", word:"joyful", ipa:"/ˈdʒɔɪfl/", pos:"adj", meaningVi:"vui vẻ", example:"It's a joyful occasion." }
      ]
    },
    {
      id: 10, title: "Energy sources", titleVi: "Nguồn năng lượng",
      words: [
        { id:"u10w1", word:"energy", ipa:"/ˈenədʒi/", pos:"n", meaningVi:"năng lượng", example:"We need energy to live." },
        { id:"u10w2", word:"solar power", ipa:"/ˈsəʊlə ˈpaʊə/", pos:"n", meaningVi:"năng lượng mặt trời", example:"Solar power is clean energy." },
        { id:"u10w3", word:"wind turbine", ipa:"/wɪnd ˈtɜːbaɪn/", pos:"n", meaningVi:"tua-bin gió", example:"Wind turbines make electricity." },
        { id:"u10w4", word:"fuel", ipa:"/ˈfjuːəl/", pos:"n", meaningVi:"nhiên liệu", example:"Petrol is a type of fuel." },
        { id:"u10w5", word:"renewable", ipa:"/rɪˈnjuːəbl/", pos:"adj", meaningVi:"tái tạo", example:"Solar energy is renewable." },
        { id:"u10w6", word:"pollute", ipa:"/pəˈluːt/", pos:"v", meaningVi:"gây ô nhiễm", example:"Cars pollute the air." },
        { id:"u10w7", word:"electricity", ipa:"/ɪˌlekˈtrɪsəti/", pos:"n", meaningVi:"điện", example:"We use electricity every day." },
        { id:"u10w8", word:"coal", ipa:"/kəʊl/", pos:"n", meaningVi:"than đá", example:"Coal is burned for power." },
        { id:"u10w9", word:"save energy", ipa:"/seɪv ˈenədʒi/", pos:"v.phr", meaningVi:"tiết kiệm năng lượng", example:"Turn off lights to save energy." },
        { id:"u10w10", word:"resource", ipa:"/rɪˈsɔːs/", pos:"n", meaningVi:"tài nguyên", example:"Water is a natural resource." },
        { id:"u10w11", word:"battery", ipa:"/ˈbætri/", pos:"n", meaningVi:"pin", example:"The phone needs a new battery." },
        { id:"u10w12", word:"environment", ipa:"/ɪnˈvaɪrənmənt/", pos:"n", meaningVi:"môi trường", example:"We must protect the environment." },
        { id:"u10w13", word:"power plant", ipa:"/ˈpaʊə plɑːnt/", pos:"n", meaningVi:"nhà máy điện", example:"The power plant produces electricity." },
        { id:"u10w14", word:"run out", ipa:"/rʌn aʊt/", pos:"v.phr", meaningVi:"cạn kiệt", example:"Oil will run out one day." },
        { id:"u10w15", word:"sustainable", ipa:"/səˈsteɪnəbl/", pos:"adj", meaningVi:"bền vững", example:"We need sustainable energy sources." }
      ]
    },
    {
      id: 11, title: "Travelling in the future", titleVi: "Du lịch trong tương lai",
      words: [
        { id:"u11w1", word:"spaceship", ipa:"/ˈspeɪsʃɪp/", pos:"n", meaningVi:"tàu vũ trụ", example:"The spaceship travels to Mars." },
        { id:"u11w2", word:"robot", ipa:"/ˈrəʊbɒt/", pos:"n", meaningVi:"rô bốt", example:"A robot can drive the car." },
        { id:"u11w3", word:"flying car", ipa:"/ˈflaɪɪŋ kɑː/", pos:"n", meaningVi:"xe bay", example:"Flying cars may exist one day." },
        { id:"u11w4", word:"automatic", ipa:"/ˌɔːtəˈmætɪk/", pos:"adj", meaningVi:"tự động", example:"The door is automatic." },
        { id:"u11w5", word:"invent", ipa:"/ɪnˈvent/", pos:"v", meaningVi:"phát minh", example:"Scientists invent new machines." },
        { id:"u11w6", word:"technology", ipa:"/tekˈnɒlədʒi/", pos:"n", meaningVi:"công nghệ", example:"Technology changes our lives." },
        { id:"u11w7", word:"driverless", ipa:"/ˈdraɪvələs/", pos:"adj", meaningVi:"không người lái", example:"Driverless cars are safer." },
        { id:"u11w8", word:"transport", ipa:"/ˈtrænspɔːt/", pos:"n", meaningVi:"phương tiện vận chuyển", example:"The bus is a form of transport." },
        { id:"u11w9", word:"passenger", ipa:"/ˈpæsɪndʒə/", pos:"n", meaningVi:"hành khách", example:"The plane has 200 passengers." },
        { id:"u11w10", word:"advanced", ipa:"/ədˈvɑːnst/", pos:"adj", meaningVi:"tiên tiến", example:"This is an advanced machine." },
        { id:"u11w11", word:"predict", ipa:"/prɪˈdɪkt/", pos:"v", meaningVi:"dự đoán", example:"Can you predict the future?" },
        { id:"u11w12", word:"hover", ipa:"/ˈhɒvə/", pos:"v", meaningVi:"bay lơ lửng", example:"The device can hover in the air." },
        { id:"u11w13", word:"destination", ipa:"/ˌdestɪˈneɪʃn/", pos:"n", meaningVi:"điểm đến", example:"Our destination is Ha Long Bay." },
        { id:"u11w14", word:"journey", ipa:"/ˈdʒɜːni/", pos:"n", meaningVi:"hành trình", example:"The journey takes two hours." },
        { id:"u11w15", word:"convenient", ipa:"/kənˈviːniənt/", pos:"adj", meaningVi:"thuận tiện", example:"This transport is very convenient." }
      ]
    },
    {
      id: 12, title: "English speaking countries", titleVi: "Các nước nói tiếng Anh",
      words: [
        { id:"u12w1", word:"country", ipa:"/ˈkʌntri/", pos:"n", meaningVi:"đất nước", example:"The UK is a beautiful country." },
        { id:"u12w2", word:"population", ipa:"/ˌpɒpjuˈleɪʃn/", pos:"n", meaningVi:"dân số", example:"The population is growing." },
        { id:"u12w3", word:"capital", ipa:"/ˈkæpɪtl/", pos:"n", meaningVi:"thủ đô", example:"London is the capital of England." },
        { id:"u12w4", word:"native speaker", ipa:"/ˈneɪtɪv ˈspiːkə/", pos:"n", meaningVi:"người bản ngữ", example:"She is a native speaker of English." },
        { id:"u12w5", word:"continent", ipa:"/ˈkɒntɪnənt/", pos:"n", meaningVi:"lục địa", example:"Australia is a continent." },
        { id:"u12w6", word:"accent", ipa:"/ˈæksənt/", pos:"n", meaningVi:"giọng (vùng miền)", example:"He has an American accent." },
        { id:"u12w7", word:"flag", ipa:"/flæɡ/", pos:"n", meaningVi:"lá cờ", example:"The flag has stars and stripes." },
        { id:"u12w8", word:"culture", ipa:"/ˈkʌltʃə/", pos:"n", meaningVi:"văn hóa", example:"I want to learn about their culture." },
        { id:"u12w9", word:"currency", ipa:"/ˈkʌrənsi/", pos:"n", meaningVi:"tiền tệ", example:"The dollar is the US currency." },
        { id:"u12w10", word:"landmark", ipa:"/ˈlændmɑːk/", pos:"n", meaningVi:"địa danh nổi tiếng", example:"Big Ben is a famous landmark." },
        { id:"u12w11", word:"official language", ipa:"/əˈfɪʃl ˈlæŋɡwɪdʒ/", pos:"n", meaningVi:"ngôn ngữ chính thức", example:"English is the official language." },
        { id:"u12w12", word:"citizen", ipa:"/ˈsɪtɪzn/", pos:"n", meaningVi:"công dân", example:"He is a citizen of Canada." },
        { id:"u12w13", word:"located", ipa:"/ləʊˈkeɪtɪd/", pos:"adj", meaningVi:"nằm ở (vị trí)", example:"The country is located near the sea." },
        { id:"u12w14", word:"diverse", ipa:"/daɪˈvɜːs/", pos:"adj", meaningVi:"đa dạng", example:"The culture is very diverse." },
        { id:"u12w15", word:"abroad", ipa:"/əˈbrɔːd/", pos:"adv", meaningVi:"ở nước ngoài", example:"She wants to study abroad." }
      ]
    }
  ]
};

// Hàm tiện ích: lấy toàn bộ từ vựng (mảng phẳng), kèm unitId/unitTitle
function getAllWords() {
  const all = [];
  VOCAB_DATA.units.forEach(u => {
    u.words.forEach(w => {
      all.push({ ...w, unitId: u.id, unitTitle: u.title, unitTitleVi: u.titleVi });
    });
  });
  return all;
}

function getUnitById(unitId) {
  return VOCAB_DATA.units.find(u => u.id === Number(unitId));
}
