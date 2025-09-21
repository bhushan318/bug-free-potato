import React, { useState } from 'react';
import { 
  Row, 
  Col, 
  Card, 
  Statistic, 
  Table, 
  Select, 
  Button, 
  Space,
  Typography,
  Tabs,
  Progress 
} from 'antd';
import { 
  LineChart, 
  Line, 
  AreaChart,
  Area,
  BarChart, 
  Bar, 
  PieChart,
  Pie,
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  ResponsiveContainer 
} from 'recharts';
import { 
  TrophyOutlined, 
  ClockCircleOutlined, 
  RiseOutlined,
  UserOutlined,
  DownloadOutlined,
  ReloadOutlined 
} from '@ant-design/icons';
import useSimulyticsStore from '../../store';
import { formatTime, formatNumber, formatPercentage } from '../../utils/helpers';

const { Title, Text } = Typography;
const { Option } = Select;

const Dashboard: React.FC = () => {
  const { dashboardData, theme } = useSimulyticsStore();
  const [timeRange, setTimeRange] = useState('24h');
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const handleExport = (format: string) => {
    console.log(`Exporting dashboard data as ${format}`);
  };

  const processColumns = [
    {
      title: 'Process Name',
      dataIndex: 'name',
      key: 'name',
      render: (text: string) => <Text strong>{text}</Text>,
    },
    {
      title: 'Avg Processing Time',
      dataIndex: 'avgTime',
      key: 'avgTime',
      render: (time: number) => formatTime(time),
    },
    {
      title: 'Total Count',
      dataIndex: 'count',
      key: 'count',
      render: (count: number) => formatNumber(count),
    },
    {
      title: 'Utilization',
      dataIndex: 'utilization',
      key: 'utilization',
      render: (util: number) => (
        <Progress
          percent={util * 100}
          size="small"
          status={util > 0.8 ? 'exception' : util > 0.6 ? 'active' : 'success'}
        />
      ),
    },
  ];

  const pieData = dashboardData.processData.map((item, index) => ({
    name: item.name,
    value: item.count,
    color: ['#1890ff', '#52c41a', '#faad14', '#722ed1', '#eb2f96'][index % 5],
  }));

  const tabItems = [
    {
      key: 'overview',
      label: 'Overview',
      children: (
        <div>
          {/* KPI Cards */}
          <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Total Entities"
                  value={dashboardData.metrics.totalEntities}
                  prefix={<UserOutlined style={{ color: theme.primaryColor }} />}
                  formatter={(value) => formatNumber(value as number)}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Avg Processing Time"
                  value={dashboardData.metrics.avgProcessingTime}
                  suffix="min"
                  prefix={<ClockCircleOutlined style={{ color: theme.secondaryColor }} />}
                  precision={1}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Throughput"
                  value={dashboardData.metrics.throughput}
                  suffix="/hr"
                  prefix={<RiseOutlined style={{ color: '#faad14' }} />}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Overall Utilization"
                  value={dashboardData.metrics.utilization}
                  formatter={(value) => formatPercentage(value as number)}
                  prefix={<TrophyOutlined style={{ color: '#f5222d' }} />}
                />
              </Card>
            </Col>
          </Row>

          {/* Time Series Charts */}
          <Row gutter={[16, 16]}>
            <Col xs={24} lg={12}>
              <Card title="Entity Flow Over Time" size="small">
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={dashboardData.timeSeriesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="entities"
                      stackId="1"
                      stroke={theme.primaryColor}
                      fill={theme.primaryColor}
                      fillOpacity={0.6}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </Card>
            </Col>
            <Col xs={24} lg={12}>
              <Card title="Throughput vs Utilization" size="small">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={dashboardData.timeSeriesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="throughput"
                      stroke={theme.primaryColor}
                      strokeWidth={2}
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="utilization"
                      stroke={theme.secondaryColor}
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            </Col>
          </Row>
        </div>
      ),
    },
    {
      key: 'processes',
      label: 'Process Analysis',
      children: (
        <div>
          <Row gutter={[16, 16]}>
            <Col xs={24} lg={16}>
              <Card title="Process Performance" size="small">
                <Table
                  dataSource={dashboardData.processData}
                  columns={processColumns}
                  pagination={false}
                  size="small"
                />
              </Card>
            </Col>
            <Col xs={24} lg={8}>
              <Card title="Entity Distribution" size="small">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Card>
            </Col>
          </Row>

          <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
            <Col span={24}>
              <Card title="Processing Time Comparison" size="small">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={dashboardData.processData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="avgTime" fill={theme.primaryColor} />
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </Col>
          </Row>
        </div>
      ),
    },
  ];

  return (
    <div style={{ padding: '16px', height: '100%', overflow: 'auto' }}>
      {/* Header */}
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col>
          <Title level={3} style={{ margin: 0 }}>
            Results Dashboard
          </Title>
          <Text type="secondary">
            Real-time simulation analytics and insights
          </Text>
        </Col>
        <Col>
          <Space>
            <Select 
              value={timeRange} 
              onChange={setTimeRange}
              style={{ width: 120 }}
            >
              <Option value="1h">Last Hour</Option>
              <Option value="24h">Last 24h</Option>
              <Option value="7d">Last 7 Days</Option>
              <Option value="30d">Last 30 Days</Option>
            </Select>
            <Button 
              icon={<ReloadOutlined />}
              onClick={handleRefresh}
              loading={refreshing}
            >
              Refresh
            </Button>
            <Select 
              placeholder="Export as..."
              style={{ width: 140 }}
              onChange={handleExport}
            >
              <Option value="csv">Export CSV</Option>
              <Option value="pdf">Export PDF</Option>
              <Option value="png">Export PNG</Option>
            </Select>
          </Space>
        </Col>
      </Row>

      {/* Dashboard Content */}
      <Tabs items={tabItems} />
    </div>
  );
};

export default Dashboard;