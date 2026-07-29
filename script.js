function showInvite() {
    const welcomeScreen = document.getElementById('welcome-screen');
    const inviteScreen = document.getElementById('invite-screen');

    // Ẩn màn hình chào mừng
    welcomeScreen.classList.add('hidden');

    // Đợi một chút rồi hiện màn hình lời mời để tạo hiệu ứng nối tiếp
    setTimeout(() => {
        inviteScreen.classList.remove('hidden');
    }, 400); // 400ms là thời gian chờ khớp với CSS transition
}