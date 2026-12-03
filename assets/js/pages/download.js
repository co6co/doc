(function () {
	const items = Array.prototype.slice.call(
		document.querySelectorAll('.download-item')
	);

	const searchInput = document.getElementById('download-search');
	const emptyTip = document.getElementById('download-empty-tip');

	if (searchInput) {
		searchInput.addEventListener('input', function () {
			const keyword = this.value.trim().toLowerCase();
			let visible = 0;
			items.forEach(function (item) {
				const name = (item.getAttribute('data-name') || '').toLowerCase();
				const matched = name.indexOf(keyword) > -1;
				item.hidden = !matched;
				if (matched) {
					visible++;
				}
			});
			if (emptyTip) {
				emptyTip.hidden = visible > 0 || items.length === 0;
			}
		});
	}

	const urlInput = document.getElementById('remote-url');
	const nameInput = document.getElementById('remote-name');
	const downloadBtn = document.getElementById('remote-download');
	const status = document.getElementById('remote-status');

	const setStatus = function (text, type) {
		if (!status) {
			return;
		}
		status.textContent = text;
		status.className = 'download-status' + (type ? ' is-' + type : '');
	};

	const fileNameFromUrl = function (url) {
		try {
			const pathname = new URL(url, window.location.href).pathname;
			const name = decodeURIComponent(pathname.split('/').pop() || '');
			return name || 'download';
		} catch (e) {
			return 'download';
		}
	};

	const saveBlob = function (blob, fileName) {
		const objectUrl = URL.createObjectURL(blob);
		const link = document.createElement('a');
		link.href = objectUrl;
		link.download = fileName;
		document.body.appendChild(link);
		link.click();
		link.remove();
		setTimeout(function () {
			URL.revokeObjectURL(objectUrl);
		}, 10000);
	};

	if (downloadBtn) {
		downloadBtn.addEventListener('click', async function () {
			const url = urlInput ? urlInput.value.trim() : '';
			if (!url) {
				setStatus('请先填写网络资源地址。', 'error');
				if (urlInput) {
					urlInput.focus();
				}
				return;
			}

			const fileName =
				(nameInput && nameInput.value.trim()) || fileNameFromUrl(url);
			const originalText = downloadBtn.textContent;

			downloadBtn.disabled = true;
			downloadBtn.textContent = '下载中...';
			setStatus('正在获取资源：' + url, '');

			try {
				const response = await fetch(url);
				if (!response.ok) {
					throw new Error('HTTP ' + response.status);
				}
				const blob = await response.blob();
				saveBlob(blob, fileName);
				setStatus('已开始下载：' + fileName, 'ok');
			} catch (err) {
				setStatus(
					'受浏览器跨域限制，无法直接保存，已在新窗口打开该资源。',
					'warn'
				);
				window.open(url, '_blank', 'noopener');
			} finally {
				downloadBtn.disabled = false;
				downloadBtn.textContent = originalText;
			}
		});
	}
})();
