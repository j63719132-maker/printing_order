document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();

    var myWhatsAppNumber = "919233281941";

    var name = document.getElementById('name').value;
    var phone = document.getElementById('phone').value;
    var service = document.getElementById('service').value;
    var qty = document.getElementById('qty').value;
    var address = document.getElementById('address').value;

    var message = "নতুন প্রিন্টিং অর্ডার!\n" +
                  "নাম: " + name + "\n" +
                  "ফোন: " + phone + "\n" +
                  "সার্ভিস: " + service + "\n" +
                  "পরিমাণ: " + qty + "\n" +
                  "ঠিকানা: " + address + "\n" +
                  "(আমার ফাইল/ছবিটি নিচে পাঠাচ্ছি)";

    var url = "https://wa.me/" + myWhatsAppNumber + "?text=" + encodeURIComponent(message);
    window.open(url, '_blank');
});
