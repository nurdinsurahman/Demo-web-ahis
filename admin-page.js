const ADMIN_SIDEBAR_MENUS = [
    {
        label: 'Dashboard',
        href: 'admin.html',
        icon: 'layout-dashboard',
        placeholder: false,
        hasChevron: false
    },
    {
        label: 'Kinerja Kepala Sekolah',
        href: 'kinerja-kepsek.html',
        icon: 'clipboard-check',
        placeholder: true,
        hasChevron: true
    },
    {
        label: 'Administrasi/Tatausaha',
        href: 'administrasi-tu.html',
        icon: 'file-spreadsheet',
        placeholder: true,
        hasChevron: true
    },
    {
        label: 'Kesiswaan',
        href: 'kesiswaan.html',
        icon: 'users',
        placeholder: true,
        hasChevron: true
    },
    {
        label: 'Kurikulum',
        href: 'kurikulum.html',
        icon: 'graduation-cap',
        placeholder: true,
        hasChevron: true
    },
    {
        label: 'Kepegawaian',
        href: 'kepegawaian.html',
        icon: 'briefcase',
        placeholder: true,
        hasChevron: true
    },
    {
        label: 'Sarpras',
        href: 'sarpras.html',
        icon: 'building-2',
        placeholder: true,
        hasChevron: true
    },
    {
        label: 'Laporan',
        href: 'laporan.html',
        icon: 'bar-chart-3',
        placeholder: true,
        hasChevron: true
    },
    {
        label: 'Pengaturan',
        href: 'pengaturan.html',
        icon: 'settings',
        placeholder: true,
        hasChevron: true
    }
];

function renderAdminSidebarMenu(activeHref = 'admin.html') {
    const navContainer = document.getElementById('admin-sidebar-nav');
    if (!navContainer) return;

    const currentFile =
        window.location.pathname.split('/').pop() || activeHref;

    navContainer.innerHTML = ADMIN_SIDEBAR_MENUS.map((item) => {
        const isActive = item.href === currentFile;

        const linkClasses = isActive
            ? 'admin-nav-item w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-blue-500/25 text-white font-semibold border border-blue-400/20 shadow-sm transition-all cursor-pointer'
            : 'admin-nav-item w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-blue-100/80 hover:bg-white/10 hover:text-white font-medium transition-all cursor-pointer';

        const iconClasses = isActive
            ? 'w-4 h-4 text-gold-400 shrink-0'
            : 'w-4 h-4 text-blue-300 shrink-0';

        const chevronHtml = item.hasChevron
            ? `<i data-lucide="chevron-right" class="w-4 h-4 shrink-0 ${isActive ? 'text-gold-400' : 'opacity-60'}"></i>`
            : '';

        const clickAttr = item.placeholder
            ? `onclick="return handlePlaceholderRoute(event, '${item.label}', '${item.href}')"`
            : '';

        return `
            <a href="${item.href}" ${clickAttr} class="${linkClasses}">
                <span class="flex items-center gap-3">
                    <i data-lucide="${item.icon}" class="${iconClasses}"></i>
                    <span>${item.label}</span>
                </span>
                ${chevronHtml}
            </a>
        `;
    }).join('');

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
    }
}

function handlePlaceholderRoute(event, menuName, fileName) {
    if (window.location.protocol === 'file:') {
        event.preventDefault();
        showToast(`Halaman "${menuName}" (${fileName}) siap dihubungkan`);
        return false;
    }
    return true;
}

function toggleAdminSidebar() {
    const sidebar = document.getElementById('admin-sidebar');
    const backdrop = document.getElementById('admin-sidebar-backdrop');
    if (sidebar) sidebar.classList.toggle('-translate-x-full');
    if (backdrop) backdrop.classList.toggle('hidden');
}

function toggleDropdown(id) {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('hidden');
}

function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className =
        'bg-navy-900 text-white text-xs font-medium px-4 py-3 rounded-xl shadow-xl border border-white/10 flex items-center gap-2.5 fade-in pointer-events-auto max-w-sm';
    toast.innerHTML = `
        <span class="w-2 h-2 rounded-full bg-gold-400 shrink-0"></span>
        <span>${message}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

window.addEventListener('click', function (e) {
    if (
        !e.target.closest('#admin-user-menu') &&
        !e.target.closest('button[onclick*="admin-user-menu"]')
    ) {
        const adminMenu = document.getElementById('admin-user-menu');
        if (adminMenu && !adminMenu.classList.contains('hidden')) {
            adminMenu.classList.add('hidden');
        }
    }
});

document.addEventListener('DOMContentLoaded', function () {
    renderAdminSidebarMenu('admin.html');
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
    }
});
