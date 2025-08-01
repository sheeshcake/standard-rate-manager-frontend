// assets
import { DashboardOutlined, DollarOutlined, SettingOutlined } from '@ant-design/icons';

// icons
const icons = {
  DashboardOutlined,
  DollarOutlined,
  SettingOutlined
};

// ==============================|| MENU ITEMS - RATE MANAGER ||============================== //

const rateManager = {
  id: 'group-rate-manager',
  title: 'Navigation',
  type: 'group',
  children: [
    {
      id: 'standard-rate',
      title: 'Standard Rate',
      type: 'item',
      url: '/rates/standard-rate',
      icon: icons.DollarOutlined,
      breadcrumbs: false
    },
    {
      id: 'rate-definition',
      title: 'Rate Definition',
      type: 'item',
      url: '/rates/rate-definition',
      icon: icons.SettingOutlined,
      breadcrumbs: false
    }
  ]
};

export default rateManager;
