var e=`
nói,học,bé,ăn,xe,tim,nhà,ở nhà,về nhà,nước,giá,mới,chọn,xong,nghĩ,suy nghĩ,thích,lên,đi lên,xuống,đi xuống,sang trái,bên trái,sang phải,bên phải,chờ,đợi,trẻ,mẹ,bố,đúng,đúng rồi,
sai,tìm,tìm hiểu,phút,giây,tuổi,bao nhiêu tuổi,mắt,tai,mũi,da,tóc,xương,lỗ,cây,sao,cắt,kéo,chai,lọ,áo,cửa,nhanh,chậm,từ từ,gấp,bán,viết,vẽ,thi,điện,pin,khóa,
video,clip,ma,ong,dao,giấy,bút,cờ,hộp,hôm nay,ngày mai,vấn đề,thời gian,bước,các bước,hoa,không được,muộn,lạnh,nóng,gió,mạng,mọi người,một mình,ai,quên,thua,vàng,
lãi,chuột,kiến,gián,voi,hổ,rắn,ghế,quạt,thang,like,app,trà,canh,mì,bún,trứng,đường,cồn,mụn,ruột,thận,gan,bú,bầu,mổ,phim,hát,sửa,sửa chữa,luật,đi chơi,đất nước,
không thích,chê,sợ,sốc,choáng,ngừng,ngưng,tránh xa,quá khứ,ngày xưa,kết quả,hướng dẫn,quy trình,công việc,đi làm,người mua,phụ nữ,đàn ông,chị em,vị trí,địa điểm,
ngay lập tức,lập tức,tại sao,vì sao,mỗi ngày,hằng ngày,hàng ngày,lịch,hồ sơ,liên hệ,hỗ trợ,lựa chọn,đánh giá,nhận xét,phát triển,vận động,vệ sinh,nghỉ ngơi,chi phí
`,t=`
# --- triệu chứng, bệnh thường gặp ---
sốt,nóng sốt,hạ sốt,sốt cao,bị sốt,cơn sốt > l:thermometer h:face-fever h:thermometer-digital 🤒 🌡 h:chills-fever ! nước sốt,sốt cà chua,sốt ruột,sốt sắng,sốt đất,cơn sốt giá,cơn sốt vàng,sốt mayonnaise
nhiệt độ,thân nhiệt,đo nhiệt độ,nhiệt kế,cặp nhiệt độ > h:thermometer-digital l:thermometer 🌡 h:high-temp
sốt xuất huyết,sốt rét > h:mosquito 🦟 h:animal-mosquitos h:breeding-sites
ho,ho khan,ho nhiều,ho có đờm,cơn ho > h:face-coughing h:coughing-alt 😷 🫁 ! ho chi minh,ho hen
đờm,khạc đờm > h:face-expectorate h:face-coughing 🤧
sổ mũi,chảy nước mũi,nghẹt mũi,ngạt mũi,hắt hơi > 🤧 h:nose h:tissue h:face-coughing
cảm cúm,cúm,cảm lạnh,bị cảm,cúm mùa,cúm a > 🤧 h:viral-lung-infection 🤒 h:virus l:thermometer
đau đầu,nhức đầu,đau nửa đầu > h:headache 🤕 h:head
chóng mặt,hoa mắt,choáng váng,hoa mắt chóng mặt > h:face-dizzy 😵‍💫 h:face-woozy
buồn nôn > h:nausea 🤢 h:face-nauseous
nôn,nôn ói,nôn trớ,nôn mửa,ói mửa,trào ngược > h:vomiting 🤮 h:face-vomiting ! nôn nóng,nôn nao
tiêu chảy,đi ngoài,rối loạn tiêu hóa > h:diarrhea l:toilet 🚽 h:intestinal-pain ! đi ngoài đường,đi ngoài trời
táo bón > h:constipation l:toilet 🚽
đau bụng,đau dạ dày,đau bao tử,đầy bụng,khó tiêu > h:intestinal-pain h:stomach 🤢
mất nước,bù nước,oresol,uống nhiều nước > l:glass-water 💧 l:droplets h:liquid-medicine
dị ứng,mẩn ngứa,nổi mẩn,mề đay > h:allergies 🤧 h:face-measles
phát ban,sởi,thủy đậu,tay chân miệng,nổi ban > h:face-measles h:allergies 🤒
hen,hen suyễn,hen phế quản,cơn hen > h:asthma-inhaler h:asthma 🫁 h:lungs
khó thở,thở gấp,thở nhanh,suy hô hấp > h:lungs 🫁 l:wind h:asthma
viêm phổi,viêm phế quản,viêm tiểu phế quản,phế quản > h:lungs 🫁 h:pneumonia
phổi,hô hấp,đường hô hấp > h:lungs 🫁 h:respirology
tim mạch,nhịp tim,điện tim > l:heart-pulse h:heart-cardiogram 🫀 h:heartbeat
huyết áp,cao huyết áp,tăng huyết áp,hạ huyết áp > h:blood-pressure h:blood-pressure-monitor l:gauge 🫀
tiểu đường,đái tháo đường,đường huyết > h:diabetes h:diabetes-measure 🩸
đột quỵ,tai biến > l:brain h:neurology 🧠 l:siren
béo phì,thừa cân,tăng cân > h:overweight ⚖ l:weight h:body-mass-index
suy dinh dưỡng,thiếu cân,nhẹ cân,còi cọc,chậm tăng cân > h:underweight h:malnutrition ⚖ l:weight
giảm cân,ăn kiêng,giữ dáng > ⚖ l:weight 🥗 l:salad
ung thư,khối u,u ác tính > l:ribbon h:ribbon h:oncology 🎗
nhiễm trùng,nhiễm khuẩn,vi khuẩn,vi trùng > h:bacteria 🦠 h:virus
vi rút,virus,siêu vi,covid,corona > h:virus 🦠 h:virus-alt
lây nhiễm,lây lan,lây bệnh,truyền nhiễm,ổ dịch,dịch bệnh,bùng phát dịch > h:outbreak 🦠 l:biohazard h:virus
ký sinh trùng,giun sán,tẩy giun > l:worm 🪱
muỗi,muỗi đốt,côn trùng đốt > h:mosquito 🦟
bỏng,bị bỏng,phỏng > h:burn l:flame h:chemical-burn 🔥 ! phỏng vấn,phỏng đoán,mô phỏng,cháy bỏng,bỏng ngô
vết thương,trầy xước,chảy máu,băng bó > l:bandage 🩹 h:bandage-adhesive 🩸
gãy xương,gãy tay,gãy chân,bó bột > h:cast l:bone 🦴 h:crutches
xương khớp,đau khớp,khớp gối,loãng xương > h:joints l:bone 🦴
đau lưng,mỏi lưng,cột sống,thoát vị,đau vai gáy > h:back-pain h:spine
ngộ độc,chất độc,độc hại,thuốc độc > h:poison l:skull ☠ l:triangle-alert
hóc,hóc dị vật,nghẹn,sặc > l:triangle-alert 🆘 h:mouth
co giật > h:chills-fever l:zap l:brain
dậy thì sớm,dậy thì > l:trending-up h:young-people 📈
mất ngủ,khó ngủ,thức khuya > h:face-sleepy l:moon 😴 🥱
mệt mỏi,kiệt sức,uể oải,mệt lử > l:battery-low 😩 🥱 🪫
căng thẳng,áp lực,stress > 😣 l:brain h:face-nervous 🤯 ! áp lực nước,áp lực khí
trầm cảm,sức khỏe tâm thần,tâm thần,rối loạn lo âu > h:mental-health l:brain h:psychology
tự kỷ,chậm nói,rối loạn phát triển > h:child-cognition l:puzzle 🧩
sâu răng,đau răng,nha khoa,mọc răng,răng sữa,nhổ răng > h:tooth 🦷 h:dental-hygiene
đánh răng,chải răng,vệ sinh răng miệng > l:toothbrush 🪥 h:dental-hygiene
cận thị,khúc xạ,đeo kính,tật khúc xạ > l:glasses 👓 h:eyeglasses
đau mắt,đau mắt đỏ,mỏi mắt,khô mắt > l:eye 👁 h:dry-eyes h:eye
rụng tóc,gội đầu > h:hair l:shower-head
mụn,trị mụn,da liễu,chăm sóc da,da khô > h:dermatology l:sparkles ✨ h:skin-layers ! mụn nhọt
đổ mồ hôi,ra mồ hôi,mồ hôi trộm > h:sweating 😅 💦
đau họng,viêm họng,viêm amidan,rát họng > h:mouth h:ear-nose-throat 😷
viêm tai,viêm tai giữa,đau tai > h:ear l:ear 👂
tai mũi họng > h:ear-nose-throat l:ear 👂
gan,viêm gan,men gan,gan nhiễm mỡ > h:liver ! gan dạ,cả gan,to gan
thận,sỏi thận,suy thận > h:kidneys
dạ dày,bao tử > h:stomach
đường ruột,ruột,lợi khuẩn,men vi sinh > h:intestine 🦠 ! ruột thịt,anh em ruột,chị em ruột,ruột gan,đứt ruột,sốt ruột
tử cung,phụ khoa,buồng trứng > h:female-reproductive-system h:gynecology
tuyến giáp > h:thyroid
não,bộ não,não bộ,trí não,thần kinh > l:brain 🧠 h:neurology
trái tim,quả tim,tim > l:heart ❤ h:heart-organ 🫀
máu,xét nghiệm máu,lấy máu > l:droplet 🩸 h:blood-drop
hiến máu,truyền máu,nhóm máu > h:blood-bag 🩸 h:blood-transfusion
xương > l:bone 🦴
mắt,đôi mắt,thị lực > l:eye 👁 👀 ! ra mắt,trước mắt,chóng mắt,mắt xích,vừa mắt,mắt bão,tận mắt,bắt mắt,đẹp mắt
tai,thính giác > l:ear 👂 ! tai nạn,tai hại,tai họa,thiên tai,tai tiếng,tai biến,tai ương
mũi > h:nose 👃 ! mũi tên,mũi tiêm,mũi nhọn,mũi vắc xin,mũi thứ,mũi khâu,mũi giày
răng,hàm răng > h:tooth 🦷
da,làn da > h:skin-layers ✨ ! da bò,đồ da,ví da,túi da,cây đa
tóc,mái tóc > h:hair
bàn chân,đôi chân > h:foot 🦶 l:footprints
bàn tay,đôi tay > l:hand ✋ 🙌
# --- khám, chữa, phòng bệnh ---
bác sĩ,thầy thuốc,bác sỹ > l:stethoscope h:doctor 👨‍⚕️ 🩺 h:doctor-female 👩‍⚕️
y tá,điều dưỡng,hộ lý > h:nurse 👩‍⚕️ l:stethoscope
khám bệnh,đi khám,khám sức khỏe,tái khám,thăm khám,phòng khám > l:stethoscope 🩺 h:stethoscope h:outpatient-department l:clipboard-plus
bệnh viện > l:hospital 🏥 h:hospital
nhập viện,nằm viện,điều trị nội trú > h:hospitalized l:bed 🏥 h:inpatient
xuất viện,ra viện > h:discharge l:house 🏠
cấp cứu,gọi cấp cứu,xe cứu thương > l:ambulance 🚑 l:siren 🚨 h:ambulance
sơ cứu,hộp cứu thương,sơ cấp cứu > l:briefcase-medical 🩹 h:cpr l:bandage
ép tim,hồi sức tim phổi > h:cpr l:heart-pulse
phẫu thuật,ca mổ,mổ,tiểu phẫu > h:general-surgery l:scissors h:stitches ! mổ xẻ,mổ gà,mổ bò,mổ lợn
thuốc,uống thuốc,viên thuốc,đơn thuốc,thuốc men > l:pill 💊 h:medicines h:pills-3 ! thuốc lá,thuốc lào,thuốc nổ,thuốc nhuộm,thuốc trừ sâu
kháng sinh > h:pills-4 💊 l:pill h:bacteria
kháng kháng sinh,lạm dụng kháng sinh,nhờn thuốc > l:triangle-alert 💊 h:bacteria
siro,thuốc nước,thuốc ho > h:liquid-medicine l:pill-bottle
thuốc bôi,kem bôi,bôi thuốc,kem dưỡng > h:topical-medicine 🧴
nhỏ mũi,nhỏ mắt,nước muối sinh lý,rửa mũi > h:drop-medicine 💧 l:droplet
vắc xin,vaccine,tiêm chủng,tiêm phòng,mũi tiêm,tiêm vắc xin,lịch tiêm > l:syringe 💉 h:syringe-vaccine h:syringe
tiêm,kim tiêm,ống tiêm > l:syringe 💉 h:syringe ! tiêm nhiễm
truyền dịch,truyền nước > h:intravenous-drip h:intravenous-bag 💧
xét nghiệm,lấy mẫu,phòng thí nghiệm > l:microscope 🔬 l:test-tube 🧪 h:test-tubes
thí nghiệm,hóa chất,hóa học > l:flask-conical 🧪 l:test-tubes ⚗
siêu âm > h:sonography h:ultrasound-scanner h:sonogram
x quang,chụp x quang,chụp chiếu,chụp phim > h:xray h:radiology 🩻
chụp ct,cộng hưởng từ > h:tac l:scan
chẩn đoán,kết luận bệnh > h:diagnostics l:clipboard-check 📋
triệu chứng,dấu hiệu,biểu hiện > h:symptom l:search 🔎 l:clipboard-list
hồ sơ bệnh án,bệnh án,hồ sơ > h:medical-records l:clipboard-list 📋
điều trị,chữa bệnh,phác đồ,chữa trị > h:medicines l:stethoscope 💊 🩺
khỏi bệnh,hồi phục,bình phục,khỏi hẳn > l:heart-pulse 💪 l:circle-check ✅
phòng bệnh,phòng ngừa,đề phòng,ngăn ngừa > l:shield-check 🛡 h:virus-shield
miễn dịch,đề kháng,sức đề kháng,tăng đề kháng > h:virus-shield l:shield-plus 🛡 h:antibody
sức khỏe,khỏe mạnh,sống khỏe > l:heart-pulse 💪 h:health ❤
bệnh nhân,người bệnh > h:regular-patient h:hospitalized 🤒 h:patient-band
nhà thuốc,hiệu thuốc,quầy thuốc > h:pharmacy l:store 💊
bảo hiểm,bảo hiểm y tế,thẻ bảo hiểm > h:insurance-card l:umbrella l:shield-check
khám từ xa,khám online,tư vấn trực tuyến > h:telemedicine l:laptop 💻
vật lý trị liệu,phục hồi chức năng > h:physical-therapy h:walk-supported
nhi khoa,khoa nhi,bệnh viện nhi > h:pediatrics l:baby 👶
rửa tay,rửa tay sạch,rửa tay xà phòng > h:wash-hands 🧼 l:soap-dispenser-droplet
nước rửa tay,sát khuẩn,khử khuẩn,cồn > h:ppe-sanitizer 🧴 l:spray-can ! cồn cào
khẩu trang,đeo khẩu trang > h:ppe-mask 😷 h:face-masked
giãn cách,cách ly > h:social-distancing h:home-quarantine 🏠
vệ sinh,vệ sinh cá nhân > h:cleaning 🧼 l:soap-dispenser-droplet ! nhà vệ sinh
xe lăn,người khuyết tật,khuyết tật > l:accessibility ♿ h:wheelchair
# --- mẹ và bé, gia đình ---
em bé,trẻ sơ sinh,sơ sinh,bé sơ sinh,trẻ nhỏ > l:baby 👶 h:baby-0306m 🍼
trẻ em,trẻ,em nhỏ,con trẻ,thiếu nhi,bé > 🧒 h:child-care l:baby 👧 ! trẻ trung,trẻ hóa,tuổi trẻ,giới trẻ,bạn trẻ,trẻ đẹp,trẻ khỏe
bú mẹ,sữa mẹ,cho con bú,bú > h:lactation 🤱 🍼
sữa,uống sữa,sữa công thức,bình sữa > l:milk 🍼 🥛 h:baby-formula ! sữa chữa,sữa tắm,sữa rửa mặt
ăn dặm,bột ăn dặm > 🥣 l:soup l:baby h:nutrition
biếng ăn,lười ăn,kén ăn > l:utensils-crossed 🍽 🥣
bỉm,tã,thay tã > h:nappy-diaper 👶
khóc,quấy khóc,khóc đêm,khóc dạ đề > h:face-crying 😢 😭
mang thai,bầu,bà bầu,thai kỳ,thai phụ,mẹ bầu > h:pregnant 🤰 h:pregnant-3638w ! bầu trời,bầu cử,bầu không khí,bầu bí,bầu cua
thai nhi,bào thai > h:fetus h:sonogram
sinh con,sinh nở,đi đẻ,sinh mổ,sinh thường > l:baby 👶 h:rmnh 🍼
bố mẹ,cha mẹ,phụ huynh,ba mẹ > h:child-care l:users 🫂
gia đình,cả nhà,người thân > l:house-heart 🏠 l:users 🫂
mẹ > h:child-care 👩 ❤ ! mẹ kiếp,tiếng mẹ đẻ,công ty mẹ
bố,người cha > 👨 h:child-care ! công bố,phân bố,bố trí,tuyên bố,bố cục,khủng bố,bố thí
ông bà,người già,người cao tuổi,người lớn tuổi,cao tuổi > 👴 👵 h:elderly
chơi với con,đồ chơi,món đồ chơi > l:toy-brick 🧸 🪁
chiều cao,tăng chiều cao,phát triển chiều cao > h:height l:ruler 📏
cân nặng,ki lô,ký lô > l:weight ⚖ h:weight
# --- ăn uống ---
ăn uống,bữa ăn,ăn,ăn cơm,bữa cơm,nhà hàng,quán ăn > l:utensils 🍽 🍚 h:nutrition
dinh dưỡng,chất dinh dưỡng,thực đơn,ăn uống lành mạnh > h:nutrition 🥗 l:salad 🥦
rau,rau xanh,rau củ,chất xơ > l:salad 🥬 🥦 h:vegetables ! rau má
trái cây,hoa quả > l:apple 🍎 🍊 h:fruits 🍇
thịt,thịt bò,thịt heo,chất đạm,protein > l:beef 🥩 🍖 ! da thịt,ruột thịt,xương thịt
thịt gà,gà rán,đùi gà > l:drumstick 🍗
cá,hải sản,ăn cá > l:fish 🐟 🦐 ! cá nhân,cá tính,cá độ,cá cược,cá thể,cá biệt
trứng,trứng gà > l:egg 🥚 🍳 ! buồng trứng,trứng nước
cơm,gạo,tinh bột > 🍚 l:wheat h:carbohydrates
phở,bún,mì,mì tôm,hủ tiếu > 🍜 l:soup ! lúa mì,bánh mì
cháo,súp,canh > l:soup 🥣 🍲 ! canh gác,canh chừng,canh tác,canh cánh,nhà canh
bánh mì > 🥖 l:sandwich 🍞
đồ ăn nhanh,đồ chiên rán,đồ chiên,thức ăn nhanh > l:hamburger 🍔 🍟 h:unhealthy-food
bánh kẹo,đồ ngọt,kẹo,bánh ngọt > l:candy 🍬 🍭 🍰
đường,ăn đường,ít đường,nhiều đường > h:sugar 🍬 l:candy ! đường phố,đường đi,con đường,trên đường,ngoài đường,qua đường,đường dài,đường ruột,đường hô hấp,đường dây,đường huyết,đường link,dọc đường,đường cao tốc,đường thẳng,đường về,đường tiêu hóa,lên đường,đường bay,đường sắt,đường tình,tuyến đường,đường máu,nẻo đường,mở đường,giữa đường,đường biển,đường truyền,đường lối,đường nét,cung đường,đường vào,đường ra,sang đường,đường tới,đường đến,tìm đường,chỉ đường,ven đường,thiên đường,đường ống,đường đời
muối,ăn mặn,ăn nhạt > 🧂 h:sodium-free ! nước muối sinh lý,dưa muối
uống nước,nước lọc,ly nước,cốc nước > l:glass-water 💧 🥤
nước ngọt,nước có ga,trà sữa,đồ uống > l:cup-soda 🥤 🧋
cà phê > l:coffee ☕
trà,uống trà,nước chè > 🍵 l:coffee ! kiểm tra,điều tra,tra cứu
rượu,rượu bia,bia,uống rượu,nhậu,say rượu > l:beer 🍺 🍷 h:alcohol ! bia đá,bia mộ
thuốc lá,hút thuốc,khói thuốc,thuốc lá điện tử > l:cigarette 🚬 h:smoking
bỏ thuốc lá,cai thuốc,cấm hút thuốc > l:cigarette-off 🚭 h:smoking-cessation
nấu ăn,vào bếp,nấu nướng,công thức nấu > l:cooking-pot 🍳 👨‍🍳 l:chef-hat
bánh sinh nhật,sinh nhật > l:cake 🎂 🎉
vitamin,vi ta min,khoáng chất,bổ sung canxi,canxi > 💊 l:pill l:citrus 🍊
ngon,ngon miệng,ngon quá > 😋 🤤 ! ngủ ngon,ngon lành
# --- ngủ, vận động, thói quen ---
ngủ,giấc ngủ,đi ngủ,ngủ ngon,ngủ đủ giấc > l:moon 😴 🛌 l:bed h:happy-sleepy
thức dậy,dậy sớm,ngủ dậy,báo thức > l:alarm-clock ⏰ 🌅
tập thể dục,vận động,thể dục,rèn luyện > l:dumbbell 🏃 h:exercise 💪
tập gym,phòng gym,cơ bắp,tập tạ > l:dumbbell 🏋️ 💪 l:biceps-flexed
chạy bộ,đi bộ > h:running 🏃 l:footprints 🚶
yoga,thiền,ngồi thiền > h:exercise-yoga 🧘
bơi,bơi lội,học bơi,hồ bơi > h:swim 🏊 l:waves-ladder
đạp xe,xe đạp > l:bike 🚲 🚴
bóng đá,đá bóng,ghi bàn,world cup > ⚽ l:goal 🥅
thể thao,thi đấu,vận động viên > l:trophy 🏅 ⚽ 🏃
tắm,tắm rửa,vòi sen > l:shower-head 🚿 🛁 l:bath ! tắm nắng
tắm nắng,phơi nắng > l:sun ☀ 🌞
nghỉ ngơi,thư giãn,xả hơi > l:coffee 😌 🛋 🛀
thói quen > l:repeat 🔁 l:calendar-check
sạch sẽ,dọn dẹp,quét nhà,lau nhà > l:brush-cleaning 🧹 🧽 h:cleaning
# --- cảm xúc ---
vui,vui vẻ,vui mừng,hạnh phúc,niềm vui > 😊 l:smile 😄 🥰 ! vui lòng
cười,buồn cười,hài hước,cười ngất > 😂 l:laugh 🤣 😆
buồn,buồn bã,nỗi buồn,thất vọng > 😢 l:frown 😞 h:face-sad ! buồn nôn,buồn ngủ,buồn cười,buồn tiểu,buồn đi
buồn ngủ > 🥱 😴 h:face-sleepy
tức giận,giận dữ,bực mình,nổi giận,cáu > 😡 l:angry 😠 😤 ! cáu bẩn
sợ,sợ hãi,hoảng sợ,đáng sợ,lo sợ > 😱 😨 👻 ! sợi
lo lắng,lo âu,lo ngại > 😟 h:face-nervous 😰
ngạc nhiên,bất ngờ,sốc,choáng > 😲 😮 🤯
yêu,tình yêu,yêu thương,thương yêu > l:heart ❤ 🥰 😍 ! yêu cầu,yêu tinh,yêu quái,yêu thích
yêu thích,thích,ưa thích > l:thumbs-up 👍 😍 l:heart ! sở thích,giải thích,thích hợp,thích ứng,thích nghi,kích thích,chú thích
không thích,ghét,chê > l:thumbs-down 👎 😒 ! chê bai
cảm ơn,biết ơn,cám ơn > 🙏 l:heart-handshake ❤
xin lỗi > 🙏 😔
tự tin,mạnh mẽ,quyết tâm > 💪 😎 l:flame
tuyệt vời,xuất sắc,quá đỉnh,hoàn hảo > 🤩 💯 l:star 🔥 👏
chúc mừng,ăn mừng,kỷ niệm > 🎉 l:party-popper 🥳 🎊
suy nghĩ,nghĩ,băn khoăn,phân vân > 🤔 l:brain 💭 ! đề nghị,nghĩa
tò mò,thắc mắc,bí ẩn > 🤔 l:circle-question-mark 🧐
bí mật,tiết lộ,giữ kín > 🤫 l:lock 🔒
im lặng,giữ yên lặng,trật tự > 🤫 l:volume-x 🔇
xấu hổ,ngại ngùng > 😳 🙈
đau lòng,tan vỡ,thất tình,chia tay > 💔 l:heart-crack 😢
cô đơn,một mình > 😔 l:user 🥀
đáng yêu,dễ thương > 🥰 😻 🐻
hy vọng,ước mơ,mơ ước,mong ước > 🌟 l:sparkles 🌈 💫
đồng cảm,ôm,an ủi > 🤗 🫂 l:heart-handshake
# --- tiền, kinh doanh ---
tiền,tiền bạc,đồng tiền,số tiền,nhiều tiền,kiếm tiền > l:coins 🪙 💰 l:banknote 💵 h:coins ! tiền sử,tiền đề,tiền lệ,tiền đình,tiền liệt,tiền mãn kinh,tiền sản giật,tiền thân,tiền tuyến,tiền phong,tiền nhiệm,tiền tố,tiền ung thư,tiền đái tháo đường,mặt tiền,tiền đạo,tiền vệ,tiền kiếp,tiền bối
tiết kiệm,để dành,tiền tiết kiệm > l:piggy-bank 🐖 🪙 💰
chi phí,giá,giá cả,giá tiền,bao nhiêu tiền,viện phí > l:tag 🏷 l:receipt 💵 ! đánh giá,giá trị,giá đỗ,quốc gia,giá như,vô giá,giá đỡ,trị giá,giá sách,giá treo,định giá,bằng mọi giá
miễn phí,không mất tiền,không tốn tiền > l:gift 🆓 🎁
giảm giá,khuyến mãi,ưu đãi,khuyến mại > l:badge-percent 🏷 🎁 l:tag
đắt,đắt đỏ,tốn kém > 💸 l:trending-up 💰 ! đắt hàng,đắt khách,đắt giá
mua,mua sắm,mua hàng,đặt hàng,chốt đơn > l:shopping-cart 🛒 🛍 l:shopping-bag
bán,bán hàng,cửa hàng,kinh doanh > l:store 🏪 🛍 ! bán kính,bán đảo,bán cầu,bán thân,bán tín bán nghi
chuyển khoản,ngân hàng,tài khoản ngân hàng > l:landmark 🏦 💳 l:credit-card
thanh toán,trả tiền,quẹt thẻ,thẻ tín dụng > l:credit-card 💳 l:hand-coins 💵
lương,thu nhập,tiền lương > l:wallet 💵 💰 ! chất lương,lương thực,lương thiện,lương tâm,lương y
đầu tư,cổ phiếu,chứng khoán,sinh lời > l:chart-candlestick 📈 l:trending-up 💹
giàu,giàu có,làm giàu,tỷ phú,triệu phú > 🤑 💰 l:gem 💎 ! giàu chất,giàu dinh dưỡng,giàu vitamin,giàu đạm
nợ,vay nợ,vay tiền,nợ nần,trả nợ > 💸 l:hand-coins l:receipt
lãi suất,lãi,lợi nhuận > l:percent 📈 l:trending-up
phá sản,thua lỗ,lỗ,mất tiền > l:trending-down 📉 💸 ! lỗ tai,lỗ mũi,lỗ hổng,lỗ đen,lỗ chân lông,cái lỗ
tăng trưởng,tăng lên,tăng nhanh,tăng vọt,gia tăng > l:trending-up 📈 l:chart-no-axes-column-increasing
giảm xuống,sụt giảm,giảm mạnh,giảm dần > l:trending-down 📉
công ty,doanh nghiệp,văn phòng > l:building-2 🏢 l:briefcase
công việc,đi làm,nghề nghiệp,việc làm > l:briefcase 💼 👨‍💼
khách hàng,người mua > l:users 🧑‍💼 l:handshake
hợp tác,bắt tay,đối tác,thỏa thuận > l:handshake 🤝
hợp đồng,ký tên,chữ ký,ký kết > l:signature ✍ l:file-pen-line 📝
quảng cáo,truyền thông,marketing > l:megaphone 📣 📢
giao hàng,vận chuyển,ship hàng,ship > l:truck 🚚 📦
lừa đảo,giả mạo,hàng giả,cảnh giác > l:venetian-mask 🎭 l:shield-alert 🚨
thuế,đóng thuế > l:receipt-text 🧾 l:landmark
vàng,giá vàng > 🥇 🪙 l:coins ! màu vàng,vàng da,vội vàng,sẵn vàng,da vàng,vàng mắt,nhẹ nhàng,lòng đỏ
kim cương,đá quý,trang sức > l:gem 💎 💍
# --- thời gian ---
thời gian,đồng hồ,mấy giờ > l:clock ⏰ 🕐 ⏳
phút,giây > l:timer ⏱ l:clock ! phút chốc,giây phút
chờ,chờ đợi,đợi > l:hourglass ⏳ l:clock
trễ,muộn,trễ giờ,quá muộn,hết hạn > l:clock-alert ⏰ 😰
hôm nay,ngày mai,lịch,lịch hẹn,đặt lịch,ngày hẹn > l:calendar-days 📅 l:calendar-check ! lịch sử,lịch sự,du lịch,thanh lịch,lý lịch
lịch sử,ngày xưa,quá khứ,cổ đại > l:scroll 📜 🏛 l:history
tương lai,sắp tới > 🔮 l:rocket 🚀
nhanh,nhanh chóng,tốc độ,siêu nhanh > l:zap ⚡ l:gauge 🚀 ! thở nhanh
chậm,từ từ,chậm rãi > 🐢 l:turtle 🐌 ! chậm nói,chậm lớn
ban đêm,buổi tối,đêm khuya,nửa đêm > l:moon 🌙 🌃
buổi sáng,sáng sớm,bình minh > l:sunrise 🌅 ☀
hằng ngày,mỗi ngày,hàng ngày > l:calendar-days 📅 l:repeat
tuổi,bao nhiêu tuổi > l:cake 🎂 ! tuổi thơ,người lớn tuổi,cao tuổi
# --- học tập, ý tưởng ---
học,học tập,đi học,học bài,học sinh,sinh viên > l:graduation-cap 🎓 l:book-open 📚 🎒 ! khoa học,y học,hóa học,văn học,sinh học,hình học,tâm lý học,bài học kinh nghiệm,học thuyết,học bơi,di truyền học,học phí
sách,đọc sách,cuốn sách,quyển sách > l:book-open 📖 📚 l:book ! chính sách,ngân sách,sách lược,danh sách
trường học,nhà trường,lớp học,đến trường > l:school 🏫 🎒
thầy cô,giáo viên,thầy giáo,cô giáo,giảng viên > 👩‍🏫 🧑‍🏫 l:presentation
thi,thi cử,kỳ thi,bài kiểm tra,điểm số > l:file-pen-line 📝 💯 ! thi thể,thực thi,thi công,thi hành,thi đấu,thi thoảng
tốt nghiệp,bằng cấp,đại học > l:graduation-cap 🎓 l:university
kiến thức,bài học,hiểu biết > l:book-open 💡 l:lightbulb 📚
ý tưởng,sáng kiến,nảy ra,mẹo,mẹo hay,bí quyết > l:lightbulb 💡
ghi nhớ,nhớ nhé,lưu ý,ghi chú,chú ý > l:pin 📌 l:notebook-pen 📝 l:circle-alert ! trí nhớ,nhớ nhà
trí nhớ,quên,hay quên,đãng trí > l:brain 🧠 🤔
khoa học,nghiên cứu,nhà khoa học > l:microscope 🔬 l:flask-conical 🧬 👨‍🔬
viết,viết bài,ghi chép > l:pencil ✍ 📝 ✏
vẽ,màu sắc,mỹ thuật > l:palette 🎨 🖌
toán,tính toán,phép tính > l:calculator 🧮 ➕ ! thanh toán,an toàn
giáo dục,đào tạo > l:graduation-cap 🎓 h:i-training-class
ngôn ngữ,tiếng anh,ngoại ngữ,phiên dịch > l:languages 🗣 🌐
# --- nói, cảnh báo, so sánh ---
nguy hiểm,cảnh báo,cẩn thận,nguy cơ,rủi ro > l:triangle-alert ⚠ 🚨 h:alert-triangle
cấm,không được,nghiêm cấm,tuyệt đối không,tránh xa > l:ban 🚫 ⛔ ❌ ! không được khỏe,không được tốt,không được đâu
sai,sai lầm,sai cách,không đúng > l:circle-x ❌ ⛔ ! sai khớp,sai bảo
đúng,đúng cách,chính xác,đúng rồi > l:circle-check ✅ 💯 ! không đúng,đúng giờ,đúng là
dừng lại,ngừng,ngưng > l:octagon-x 🛑 ✋
an toàn,bảo vệ,yên tâm > l:shield-check 🛡 ✅
quan trọng,trọng yếu,cốt lõi > ❗ l:star 📌 l:circle-alert
khẩn cấp,gấp,ngay lập tức,lập tức > l:siren 🚨 ⚡ ! gấp đôi,gấp ba,gấp rưỡi,gấp mười,gấp nhiều,gấp gáp
câu hỏi,hỏi đáp,tại sao,vì sao > l:circle-question-mark ❓ 🤔 ! ngôi sao
trả lời,câu trả lời,giải đáp > l:message-circle-reply 💬 ✅
so sánh,khác nhau,đối đầu > l:scale ⚖ l:git-compare 🆚
lựa chọn,chọn > l:mouse-pointer-click 👉 l:list-checks ! chọn lọc
mục tiêu,đích đến,nhắm tới > l:target 🎯
kết quả,thành công,thành tựu,chiến thắng > l:trophy 🏆 🎉
vô địch,quán quân,số một,đứng đầu > l:trophy 🏆 🥇 l:crown 👑
thất bại,thua cuộc,thua > l:circle-x 😞 📉
hoàn thành,xong,xong rồi,đã xong > l:circle-check-big ✅ 🏁
bước,các bước,quy trình,hướng dẫn > l:list-ordered 👣 l:footprints 📋 ! bước chân,bước vào,bước ra
danh sách,liệt kê > l:list-checks 📋
thống kê,số liệu,biểu đồ,dữ liệu > l:chart-column 📊 📈
phần trăm,tỷ lệ > l:percent 📊 l:chart-pie
mới,mới nhất,ra mắt > l:sparkles 🆕 ✨ ! mới có thể,vừa mới,mới đây,mới biết,đổi mới
tin tức,báo chí,tin nóng,thời sự > l:newspaper 📰 🗞
tìm,tìm kiếm,tìm hiểu,tra cứu > l:search 🔍 🔎
giải pháp,cách giải quyết > l:puzzle 🧩 💡 l:key 🔑
vấn đề,rắc rối,sự cố > l:triangle-alert 🤔 ❗
nói,trò chuyện,tâm sự,chia sẻ > l:message-circle 💬 🗣 l:messages-square ! nói chung,nói riêng,nói thật
họp,cuộc họp,hội thảo,hội nghị > l:presentation 👥 l:users ! phù hợp
tư vấn,hỗ trợ,tổng đài > l:headset 📞 💬 h:contact-support
thông báo,nhắc nhở,đừng quên > l:bell-ring 🔔 📢
giúp đỡ,cứu giúp,tương trợ > l:hand-helping 🤝 l:life-buoy 🆘
từ thiện,quyên góp,ủng hộ > l:hand-heart 💝 🤲 l:hand-coins
pháp luật,luật,quy định,vi phạm,tòa án > l:gavel ⚖ l:scale 📜 ! kỷ luật
cảnh sát,công an > 👮 🚓 l:siren
chữa cháy,cháy nhà,hỏa hoạn,đám cháy > l:fire-extinguisher 🚒 🔥 l:flame
lửa,ngọn lửa,đang hot,bùng nổ > l:flame 🔥
tái chế,môi trường,bảo vệ môi trường,rác thải > l:recycle ♻ l:leaf 🌱
# --- công nghệ, mạng ---
điện thoại,smartphone,điện thoại di động > l:smartphone 📱 ! gọi điện thoại,số điện thoại
gọi điện,gọi điện thoại,số điện thoại,hotline,liên hệ > l:phone-call 📞 ☎
máy tính,laptop,máy vi tính > l:laptop 💻 🖥
internet,mạng,trực tuyến,online,website,trang web > l:globe 🌐 l:wifi ! tính mạng,mạng sống,sinh mạng,cách mạng,mạng người
mạng xã hội,facebook,tiktok,zalo > l:share-2 📱 💬 l:thumbs-up
trí tuệ nhân tạo,ai,chat gpt,robot,rô bốt > l:bot 🤖 l:brain-circuit l:sparkles ! ai cũng,ai đó,ai mà,có ai,không ai,những ai,ai nấy,ai là,của ai,cho ai,với ai,bất cứ ai,bất kỳ ai,ai biết
phần mềm,ứng dụng,app > l:app-window 📱 💻
tin nhắn,nhắn tin,bình luận,comment > l:message-circle 💬 ✉
email,thư điện tử,hòm thư,gửi thư > l:mail 📧 ✉
mật khẩu,bảo mật,khóa > l:lock 🔒 🔑 ! khóa học,từ khóa,thủ khoa
chìa khóa > l:key 🔑 🗝
máy ảnh,chụp ảnh,bức ảnh,chụp hình > l:camera 📷 📸
quay phim,quay video,video,clip > l:video 🎥 🎬 l:clapperboard
phim,bộ phim,xem phim,điện ảnh > l:clapperboard 🎬 🍿 ! chụp phim
âm nhạc,bài hát,nghe nhạc,ca khúc,ca sĩ > l:music 🎵 🎶 🎧
hát,karaoke > l:mic 🎤 🎶
podcast,phỏng vấn,thu âm,ghi âm > l:mic 🎙 l:podcast
tivi,truyền hình,ti vi > l:tv 📺
trò chơi,chơi game,game,game thủ > l:gamepad-2 🎮 🕹
đăng ký kênh,đăng ký,theo dõi kênh,subscribe > l:bell-ring 🔔 l:circle-play 👍 ! đăng ký khám,đăng ký kết hôn
thả tim,nhấn like,bấm like,like > l:thumbs-up 👍 ❤
chia sẻ video,share > l:share-2 ↗ 📤
pin,hết pin,sạc,sạc pin > l:battery-charging 🔋 🪫 l:plug-zap
điện,điện giật,ổ điện > l:zap ⚡ 🔌 l:plug ! điện thoại,điện tử,điện ảnh,gọi điện,điện tim,bưu điện,cung điện,điện giải,đại điện
cài đặt,thiết lập,tùy chỉnh > l:settings ⚙ l:sliders-horizontal
sửa chữa,sửa,hỏng,bị hỏng > l:wrench 🔧 🛠 ! sửa soạn
xây dựng,công trường,xây nhà > l:hammer 🏗 👷 l:construction
tải về,tải xuống,download > l:download 📥 ⬇
# --- đi lại, nơi chốn ---
xe máy > 🛵 h:basic-motorcycle 🏍
ô tô,xe hơi,lái xe,xe > l:car 🚗 🚙
xe buýt,xe khách > l:bus 🚌
tàu hỏa,xe lửa,tàu điện > l:train-front 🚆 🚇
máy bay,chuyến bay,sân bay > l:plane ✈ 🛫
tàu thủy,con tàu,thuyền > l:ship 🚢 ⛵
giao thông,kẹt xe,tắc đường,đèn đỏ > 🚦 l:traffic-cone 🚗
mũ bảo hiểm > 🪖 l:hard-hat 🛵
du lịch,chuyến đi,đi chơi,kỳ nghỉ > l:tree-palm 🏖 ✈ l:luggage 🧳
biển,bãi biển,đi biển > l:waves 🏖 🌊 ! biển số,biển báo,biển hiệu,phổ biển,biển thủ
núi,leo núi,ngọn núi > l:mountain ⛰ 🏔
rừng,khu rừng,cây cối > l:trees 🌲 🌳
bản đồ,địa chỉ,vị trí,địa điểm > l:map-pin 📍 🗺
việt nam,đất nước,quê hương > l:flag ⭐ 🚩
hà nội,sài gòn,thành phố,đô thị > l:building-2 🏙 🌆
nhà,ngôi nhà,căn nhà,ở nhà,về nhà > l:house 🏠 🏡 ! nhà khoa học,nhà thuốc,nhà nước,nhà trường,nhà hàng,nhà báo,nhà sản xuất,nhà máy,nhà văn,nhà vệ sinh,nhà đầu tư,nhà vua,nhà thơ,nhà cung cấp,nhà chùa,chủ nhà
nhà vệ sinh,toilet,bồn cầu > l:toilet 🚽 🚻
thế giới,toàn cầu,quốc tế,trái đất > l:earth 🌍 🌏 l:globe
khách sạn > l:hotel 🏨 🛎
nhà máy,công nghiệp,sản xuất > l:factory 🏭 ⚙
nông nghiệp,nông dân,ruộng lúa,trồng trọt > l:wheat 🌾 l:tractor 🚜
chùa,đi chùa,cầu nguyện,phật > 🙏 h:temple 🛕 ! chùa chiền
# --- thời tiết, thiên nhiên ---
nắng,trời nắng,nắng nóng,mặt trời > l:sun ☀ 🌞 🥵
nóng,nóng bức,oi bức > 🥵 l:flame l:thermometer-sun 🔥 ! nóng tính,nóng lòng,nóng vội,nóng giận,nôn nóng,nóng hổi
mưa,trời mưa,mưa to > l:cloud-rain 🌧 ☔ l:umbrella
bão,giông bão,sấm sét,lũ lụt > l:cloud-lightning ⛈ 🌀 🌪 ! bão táp,cơn bão giá
lạnh,trời lạnh,rét,giá rét,mùa đông > l:snowflake 🥶 ❄ l:thermometer-snowflake ! lạnh lùng,cảm lạnh,ớn lạnh,sốt rét
gió,gió mùa > l:wind 💨 🌬 ! gió hợp
giao mùa,chuyển mùa,thời tiết,thay đổi thời tiết > l:cloud-sun 🌦 ⛅
không khí,ô nhiễm,ô nhiễm không khí,bụi mịn > l:wind 🌫 h:ppe-mask 😷 ! không khí gia đình
nước,nước sạch,nguồn nước > l:droplet 💧 h:running-water ! nước ngoài,đất nước,nhà nước,cả nước,trong nước,nước ngọt,nước mắt,các nước,nước mỹ,nước ta,nước nhà,nước sốt,nước mắm,nước tiểu,nước da,nước đi
hoa,bông hoa,tặng hoa > l:flower-2 🌸 💐 🌹 ! hoa quả,hoa mắt,hoa hậu,hoa kỳ,văn hoa,hoa hồng giới thiệu,tinh hoa,trung hoa
cây,trồng cây,cây xanh > l:tree-deciduous 🌳 🌱 l:sprout ! cây số,cây vàng,cây bút,cây xăng
mặt trăng,trăng,trung thu > l:moon 🌕 🥮 ! trăng trối,tuần trăng mật
ngôi sao,sao,năm sao > l:star ⭐ 🌟 ! tại sao,vì sao,làm sao,sao chép,sao lại,không sao,sao cho,sao vậy,sao không,sao mà,thế sao,có sao,ra sao,bản sao,sao kê
vũ trụ,không gian,hành tinh > l:orbit 🪐 🌌 🚀 ! không gian sống,không gian mạng
phóng,bứt phá,cất cánh > l:rocket 🚀 ! giải phóng,phóng to,phóng viên,phóng sự,phóng xạ,phóng khoáng,văn phóng
# --- động vật ---
chó,con chó,cún,cún con > l:dog 🐶 🐕 ! chó má
mèo,con mèo,mèo con > l:cat 🐱 🐈
thú cưng,vật nuôi > l:paw-print 🐾 🐶
chim,con chim > l:bird 🐦
gà,con gà > 🐔 h:animal-chicken 🐓 ! gà rán,thịt gà,trứng gà,gà mờ
heo,con heo,con lợn,lợn > 🐷 h:animal-pig 🐖 ! heo đất,mèo nheo
bò,con bò > 🐮 h:animal-cow 🐄 ! thịt bò,tập bò,bò sát,ốc bươu,mổ bò
chuột,con chuột > l:rat 🐭 h:animal-rat ! chuột rút,dưa chuột,chuột máy tính
thỏ,con thỏ > l:rabbit 🐰
khỉ,con khỉ > 🐵 🙈
hổ,con hổ > 🐯 🐅 ! xấu hổ,hổ thẹn,hổ phách
sư tử > 🦁
voi,con voi > 🐘 ! vòi voi
rắn,con rắn,rắn cắn > h:animal-snake 🐍 ! rắn chắc,cứng rắn,chất rắn
gấu,con gấu,gấu trúc > l:panda 🐻 🐼
rồng,con rồng > 🐉 🐲
ong,mật ong,con ong > 🐝 🍯
bướm,con bướm > 🦋
khủng long > 🦖 🦕
cá mập > 🦈
kiến,con kiến > 🐜 ! ý kiến,kiến thức,chứng kiến,kiến trúc,dự kiến,kiến nghị,sáng kiến,kiến tạo,kiên trì
gián,con gián > 🪳 ! gián tiếp,gián đoạn,gián điệp
# --- lễ, vật dụng, khác ---
tết,năm mới,tết nguyên đán,lì xì > 🧧 🎆 🎉 🌸
giáng sinh,noel > 🎄 🎅 l:tree-pine
đám cưới,kết hôn,cưới > 💍 👰 💒 ! mắc cưới
quà,quà tặng,món quà,tặng quà > l:gift 🎁
tiệc,bữa tiệc,liên hoan > 🥳 l:party-popper 🎊 ! tiệc tùng
quần áo,thời trang,áo > l:shirt 👕 👗 ! ảo
giày,đôi giày > 👟 👠
túi xách,ba lô,cặp sách > l:backpack 🎒 👜
chai,lọ,cái chai > l:milk 🍾 ! chai sạn
hộp,đóng hộp,gói hàng > l:package 📦 ! hộp sọ
kéo,cái kéo,cắt > l:scissors ✂ ! kéo dài,kéo theo,lôi kéo,cắt lời,kéo đến,kéo xuống,kéo lên,cắt nghĩa,cắt giảm
dao,con dao > 🔪 l:pocket-knife ! dao động,giao
bom,vụ nổ > l:bomb 💣 💥
phép thuật,ảo thuật,kỳ diệu > l:wand-sparkles 🪄 ✨
ma,con ma,ma quỷ > l:ghost 👻 ! ma túy,ma trận,ma sát,đám ma,ma xát
vua,hoàng đế,nữ hoàng > l:crown 👑 ! vua chúa
chiến tranh,trận đánh,chiến đấu > l:swords ⚔ 🛡
may mắn,vận may > l:clover 🍀 l:dices
giấc mơ,nằm mơ > 💭 l:cloud-moon 🌙
bạn bè,người bạn,đồng đội > l:users 🫂 🤝
cộng đồng,mọi người,đám đông > l:users 👥 h:community-meeting
phụ nữ,chị em > 👩 h:woman ♀ ! chị em ruột
đàn ông,nam giới,phái mạnh > 👨 h:man ♂
việc nhà,nội trợ > 🧹 l:house h:domestic-worker
điều hòa,máy lạnh,quạt > l:air-vent ❄ l:fan 🌬 ! điều hòa kinh nguyệt
tủ lạnh,bảo quản lạnh > l:refrigerator ❄
ghế,sofa > l:sofa 🛋 🪑
bút,cây bút > l:pen ✏ 🖊
giấy,tờ giấy,giấy tờ,tài liệu > l:file-text 📄 📑
thùng rác,vứt đi,bỏ đi > l:trash-2 🗑
cửa,cánh cửa,mở cửa > l:door-open 🚪 ! cửa hàng
thang,cầu thang,leo thang > 🪜 l:arrow-up-from-line
kính lúp > l:search 🔍
cờ,lá cờ > l:flag 🚩 ! tình cờ,cờ bạc,cờ vua,bất cờ
phát triển,lớn lên,trưởng thành > l:sprout 🌱 l:trending-up 📈
cân bằng,cân đối,công bằng > l:scale ⚖
năng lượng,tràn đầy năng lượng > l:zap ⚡ 🔋
chất lượng,đạt chuẩn,uy tín,chứng nhận > l:badge-check ✅ l:award 🏅
đánh giá,nhận xét > l:star ⭐ 📝
nối tiếp,liên kết,kết nối > l:link 🔗 l:network
lên,đi lên > l:arrow-up ⬆
xuống,đi xuống > l:arrow-down ⬇
sang trái,bên trái > l:arrow-left ⬅
sang phải,bên phải > l:arrow-right ➡
đi thẳng,mũi tên > l:move-right ➡ 👉
tai nạn,tai nạn giao thông,va chạm > l:triangle-alert l:siren 🚑 ⚠ l:ambulance
tử vong,qua đời,mất mạng,tính mạng > l:heart-pulse l:triangle-alert 🕯 l:hand-heart
đám tang,chia buồn,tưởng niệm > 🕯 l:flower-2 🥀
đuối nước,chết đuối > l:life-buoy 🛟 l:triangle-alert l:waves
`;export{t as CONCEPTS_VI,e as SEARCH_ONLY_VI};