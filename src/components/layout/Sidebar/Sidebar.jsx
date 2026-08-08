import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BoxIcon } from 'boxicons-react';
import { SideBarOptions } from '../../../constants/SideBarOptions';
import styles from './Sidebar.module.css';

const Sidebar = () => {
  const location = useLocation();
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (id) => {
    setOpenMenus((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <aside className={styles.sidebar}>
      {SideBarOptions.map((section, index) => (
        <div key={index}>
          {section.title && <div className={styles.sectionTitle}>{section.title}</div>}
          <ul className={styles.menuList}>
            {section.items.map((item) => {
              const hasSubmenu = Boolean(item.submenu && item.submenu.length > 0);
              const isParentActive = hasSubmenu
                ? item.submenu.some((sub) => location.pathname === sub.route)
                : location.pathname === item.route;
              const isOpen = openMenus[item.id] ?? isParentActive;

              return (
                <li key={item.id}>
                  {hasSubmenu ? (
                    <div>
                      <div
                        className={`${styles.item} ${isParentActive ? styles.active : ''}`}
                        onClick={() => toggleMenu(item.id)}
                        style={{ cursor: 'pointer', justifyContent: 'space-between' }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          {item.icon && <BoxIcon name={item.icon} className={styles.icon} />}
                          <span>{item.title}</span>
                        </div>
                        <BoxIcon name="chevron-down" className={isOpen ? styles.arrowOpen : styles.arrowIcon} />
                      </div>
                      {isOpen && (
                        <ul className={styles.submenuList}>
                          {item.submenu.map((sub) => {
                            const isSubActive = location.pathname === sub.route;
                            return (
                              <li key={sub.id}>
                                <Link
                                  to={sub.route}
                                  className={`${styles.subItem} ${isSubActive ? styles.active : ''}`}
                                >
                                  <span>{sub.title}</span>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  ) : (
                    <Link
                      to={item.route}
                      className={`${styles.item} ${isParentActive ? styles.active : ''}`}
                    >
                      {item.icon && <BoxIcon name={item.icon} className={styles.icon} />}
                      <span>{item.title}</span>
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </aside>
  );
};

export default Sidebar;
