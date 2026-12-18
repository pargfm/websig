var wms_layers = [];

var format_communes_bf1communes_bf_0 = new ol.format.GeoJSON();
var features_communes_bf1communes_bf_0 = format_communes_bf1communes_bf_0.readFeatures(json_communes_bf1communes_bf_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_communes_bf1communes_bf_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_communes_bf1communes_bf_0.addFeatures(features_communes_bf1communes_bf_0);
var lyr_communes_bf1communes_bf_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_communes_bf1communes_bf_0, 
                style: style_communes_bf1communes_bf_0,
                popuplayertitle: 'communes_bf(1) — communes_bf',
                interactive: true,
                title: '<img src="styles/legend/communes_bf1communes_bf_0.png" /> communes_bf(1) — communes_bf'
            });
var format_forages_2025_propre_1 = new ol.format.GeoJSON();
var features_forages_2025_propre_1 = format_forages_2025_propre_1.readFeatures(json_forages_2025_propre_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_forages_2025_propre_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_forages_2025_propre_1.addFeatures(features_forages_2025_propre_1);
var lyr_forages_2025_propre_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_forages_2025_propre_1, 
                style: style_forages_2025_propre_1,
                popuplayertitle: 'forages_2025_propre',
                interactive: true,
    title: 'forages_2025_propre<br />\
    <img src="styles/legend/forages_2025_propre_1_0.png" /> 0,8 - 1,7<br />\
    <img src="styles/legend/forages_2025_propre_1_1.png" /> 1,7 - 2,6<br />\
    <img src="styles/legend/forages_2025_propre_1_2.png" /> 2,6 - 3,5<br />\
    <img src="styles/legend/forages_2025_propre_1_3.png" /> 3,5 - 4,4<br />\
    <img src="styles/legend/forages_2025_propre_1_4.png" /> 4,4 - 5,3<br />\
    <img src="styles/legend/forages_2025_propre_1_5.png" /> 5,3 - 6,2<br />\
    <img src="styles/legend/forages_2025_propre_1_6.png" /> 6,2 - 7,1<br />\
    <img src="styles/legend/forages_2025_propre_1_7.png" /> 7,1 - 8<br />' });

lyr_communes_bf1communes_bf_0.setVisible(true);lyr_forages_2025_propre_1.setVisible(true);
var layersList = [lyr_communes_bf1communes_bf_0,lyr_forages_2025_propre_1];
lyr_communes_bf1communes_bf_0.set('fieldAliases', {'fid': 'fid', 'code_com': 'code_com', 'nom': 'nom', 'province': 'province', 'ind_nb_points_eau': 'ind_nb_points_eau', 'ind_menages_2025_fictif': 'ind_menages_2025_fictif', });
lyr_forages_2025_propre_1.set('fieldAliases', {'code_forage': 'code_forage', 'nom': 'nom', 'code_com': 'code_com', 'commune': 'commune', 'latitude': 'latitude', 'longitude': 'longitude', 'debit_m3h': 'debit_m3h', 'date_real': 'date_real', 'etat': 'etat', });
lyr_communes_bf1communes_bf_0.set('fieldImages', {'fid': 'TextEdit', 'code_com': 'TextEdit', 'nom': 'TextEdit', 'province': 'TextEdit', 'ind_nb_points_eau': 'Range', 'ind_menages_2025_fictif': 'Range', });
lyr_forages_2025_propre_1.set('fieldImages', {'code_forage': 'TextEdit', 'nom': 'TextEdit', 'code_com': 'TextEdit', 'commune': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'debit_m3h': 'TextEdit', 'date_real': 'DateTime', 'etat': 'ValueMap', });
lyr_communes_bf1communes_bf_0.set('fieldLabels', {'fid': 'hidden field', 'code_com': 'inline label - always visible', 'nom': 'inline label - always visible', 'province': 'inline label - always visible', 'ind_nb_points_eau': 'inline label - always visible', 'ind_menages_2025_fictif': 'inline label - always visible', });
lyr_forages_2025_propre_1.set('fieldLabels', {'code_forage': 'inline label - always visible', 'nom': 'inline label - always visible', 'code_com': 'inline label - always visible', 'commune': 'inline label - always visible', 'latitude': 'inline label - always visible', 'longitude': 'inline label - always visible', 'debit_m3h': 'inline label - always visible', 'date_real': 'inline label - always visible', 'etat': 'inline label - always visible', });
lyr_forages_2025_propre_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});