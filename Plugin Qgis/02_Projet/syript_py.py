layer = iface.activeLayer()
layer.getFeatures()
output = open('C:/Users/danie/HEIG/S4/GIN/Plugin Qgis/03_output/pointSol.txt','w')
for feature in layer.getFeatures():
    geom = feature.geometry()
    if(feature['name']):
        name = feature['name']
    else :
        name = 'null'
    data = name+ 'with Coord x = '+ str(geom.asPoint().x()) + ' and Coord y = '+ str(geom.asPoint().y())
    line = '%s\n' % (data)
    line_encode = line.encode('utf-8')
    output.write(str(line_encode))
output.close()