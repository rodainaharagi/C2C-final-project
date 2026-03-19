
const NextPage = () => {

  const boxStyle = {
    width: '38px',
    height: '38px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '8px',
    border: '1px solid #E5E7EB',
    backgroundColor: '#FFFFFF',
    fontSize: '14px',
    color: 'gray',
    cursor: 'pointer',
    margin: '0 4px'
  };

 
  const activeStyle = {
    ...boxStyle,
    backgroundColor: '#16439c', // اللون الأزرق من الصورة
    color: 'white',
    border: 'none',
  };

  // الأزرار الجانبية (الأسهم)
  const navStyle = {
    ...boxStyle,
    backgroundColor: '#F9FAFB',
    color: '#000',
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      {/* زر السابق */}
      <div style={navStyle}>&lt;</div>

      {/* رقم 1 (النشط) */}
      <div style={activeStyle}>1</div>

      {/* باقي الأرقام */}
      <div style={boxStyle}>2</div>
      <div style={boxStyle}>3</div>

      {/* النقاط */}
      <span style={{ color: '#9CA3AF', margin: '0 8px' }}>...</span>

      {/* الرقم الأخير */}
      <div style={boxStyle}>12</div>

      {/* زر التالي */}
      <div style={navStyle}>&gt;</div>
    </div>
  );
};

export default NextPage;