(() => {
  'use strict';

  document.querySelectorAll('[data-tabs]').forEach(group => {
    const tabs = [...group.querySelectorAll('a[href^="#"]')];
    const panels = tabs.map(tab => document.getElementById(tab.hash.slice(1)));
    if (!tabs.length || panels.some(panel => !panel)) return;

    const vertical = group.classList.contains('journey-options');
    group.setAttribute('role', 'tablist');
    if (vertical) group.setAttribute('aria-orientation', 'vertical');

    tabs.forEach((tab, index) => {
      const panel = panels[index];
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panel.id);
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      panel.tabIndex = 0;
    });

    function select(index, focus = false) {
      tabs.forEach((tab, position) => {
        const active = position === index;
        tab.tabIndex = active ? 0 : -1;
        tab.setAttribute('aria-selected', String(active));
        panels[position].hidden = !active;
      });
      if (focus) {
        tabs[index].focus();
        group.parentElement.setAttribute('data-tab-changed', '');
        panels[index].parentElement.setAttribute('data-tab-changed', '');
      }
    }

    select(Math.max(0, tabs.findIndex(tab => tab.hash === window.location.hash)));

    group.addEventListener('click', event => {
      const index = tabs.indexOf(event.target.closest('[role=tab]'));
      if (index === -1) return;
      event.preventDefault();
      select(index, true);
    });

    group.addEventListener('keydown', event => {
      const current = tabs.indexOf(event.target);
      if (current === -1) return;
      const previous = vertical ? 'ArrowUp' : 'ArrowLeft';
      const next = vertical ? 'ArrowDown' : 'ArrowRight';
      const destinations = {
        [previous]: (current + tabs.length - 1) % tabs.length,
        [next]: (current + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
        ' ': current
      };
      if (!Object.hasOwn(destinations, event.key)) return;
      event.preventDefault();
      select(destinations[event.key], true);
    });
  });
})();
